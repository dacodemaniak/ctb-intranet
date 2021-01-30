<?php

namespace Ctb\Repositories;

use Ctb\Entities\Domaine;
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
    
    /**
     * Current class
     * @var string
     */
    private $class;
    
    /**
     * Query table Alias
     * @var string
     */
    private $alias;
    
    public function __construct(EntityManagerInterface $em, ClassMetadata $class)
    {
        parent::__construct($em, $class);
        
        $this->request = Kernel::create()->getRequest();
        
        $this->class = Domaine::class;
        $this->alias = 'd';
    }
    
    /**
     * Returns all of Domaine
     * @return array
     */
    public function all(): array {
        $query = $this->setQuery()->getQuery();
        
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
        $queryBuilder = $this->setQuery()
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
        $queryBuilder = $this->setQuery()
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
    private function setQuery(): QueryBuilder {
        $queryBuilder = $this->_em->createQueryBuilder($this->alias);
        
        // Read API annotations
        $apiReader = new ApiReader($this->class);
        $annotations = $apiReader->read()->getPropertyAnnotations();
        
        // Create the select string from annotations
        foreach ($annotations as $property => $annotation) {
            if ($annotation !== null) {
                if ($this->request->getMatchingRoute()->check($annotation)) {
                    $queryBuilder->addSelect($this->alias . '.' . $property);
                }
            }
        }
        $queryBuilder
            ->from($this->class, $this->alias)
            ->orderBy($this->alias . '.code');

        
        return $queryBuilder;
        
    }
}
