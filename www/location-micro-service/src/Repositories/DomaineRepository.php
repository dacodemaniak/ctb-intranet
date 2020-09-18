<?php

namespace IDea\Repositories;

use IDea\Entities\Domaine;
use Doctrine\ORM\EntityRepository;
use Doctrine\Persistence\Mapping\ClassMetadata;
use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\QueryBuilder;
use IDea\Core\Annotations\Readers\ApiReader;
use IDea\Core\Http\Request\Request;
use IDea\Kernel;

/**
 * @method Domaine|null find($id, $lockMode = null, $lockVersion = null)
 * @method Domaine|null findOneBy(array $criteria, array $orderBy = null)
 * @method Domaine[]    findAll()
 * @method Domaine[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class DomaineRepository extends EntityRepository
{
    /**
     * Instance of the current Request
     * @var Request
     */
    private $request;
    
    public function __construct(EntityManagerInterface $em, ClassMetadata $class)
    {
        parent::__construct($em, $class);
        
        $this->request = Kernel::create()->getRequest();
    }
    
    /**
     * Returns all of Domaine
     * @return array
     */
    public function all(): array {
        $query = $this->domaineQuery()->getQuery();
        
        try {
            return $query->execute();
        } catch (Doctrine\ORM\Query\QueryException $e) {
            return [];
        }
    }
    
    /**
     * Query database against domaine beginning with partial content
     * @param string $partial
     * @return array
     */
    public function fromName(string $partial): array {
        $queryBuilder = $this->domaineQuery()
        ->where('d.domaine LIKE :partial')
        ->setParameter('partial', '%' . $partial . '%')
        ->setFirstResult(0)
        ->setMaxResults(20);
        
        $query = $queryBuilder->getQuery();
        
        try {
            return $query->execute();
        } catch (Doctrine\ORM\Query\QueryException $e) {
            return [];
        }
    }
    
    /**
     * Get the domain with the given code
     * @param string $partial
     * @return array
     */
    public function fromCode(string $partial): array {
        $queryBuilder = $this->domaineQuery()
        ->where('d.code = :partial')
        ->setParameter('partial', $partial);
        
        $query = $queryBuilder->getQuery();
        
        try {
            return $query->execute();
        } catch (Doctrine\ORM\Query\QueryException $e) {
            return [];
        }
    }
    
    /**
     * Sets the query prototype to return name and zipCode
     * @return QueryBuilder
     */
    private function domaineQuery(): QueryBuilder {
        $queryBuilder = $this->_em->createQueryBuilder('d');
        
        // Read API annotations
        $apiReader = new ApiReader(Domaine::class);
        $annotations = $apiReader->read()->getPropertyAnnotations();
        
        // Create the select string from annotations
        foreach ($annotations as $property => $annotation) {
            if ($annotation !== null) {
                if (in_array($this->request->getRequestMethod(), $annotation->methods)) {
                    if (in_array($this->request->getMatchingRoute()["name"], $annotation->routes)) {
                        $queryBuilder->addSelect('d.' . $property);
                    }
                }
            }
        }
        $queryBuilder
            ->from(Domaine::class, 'd')
            ->orderBy('d.code');

        
        return $queryBuilder;
        
    }
}
