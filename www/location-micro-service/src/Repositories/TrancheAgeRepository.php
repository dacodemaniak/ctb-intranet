<?php

namespace Ctb\Repositories;

use Ctb\Entities\TrancheAge;
use Doctrine\ORM\EntityRepository;
use Doctrine\Persistence\Mapping\ClassMetadata;
use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\QueryBuilder;
use IDea\Core\Annotations\Readers\ApiReader;
use IDea\Core\Http\Request\Request;
use IDea\Kernel;

/**
 * @method TrancheAge|null find($id, $lockMode = null, $lockVersion = null)
 * @method TrancheAge|null findOneBy(array $criteria, array $orderBy = null)
 * @method TrancheAge[]    findAll()
 * @method TrancheAge[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class TrancheAgeRepository extends EntityRepository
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
        
        $this->class = TrancheAge::class;
        $this->alias = 'ta';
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
    
    // /**
    //  * @return TrancheAge[] Returns an array of TrancheAge objects
    //  */
    /*
    public function findByExampleField($value)
    {
        return $this->createQueryBuilder('t')
            ->andWhere('t.exampleField = :val')
            ->setParameter('val', $value)
            ->orderBy('t.id', 'ASC')
            ->setMaxResults(10)
            ->getQuery()
            ->getResult()
        ;
    }
    */

    /*
    public function findOneBySomeField($value): ?TrancheAge
    {
        return $this->createQueryBuilder('t')
            ->andWhere('t.exampleField = :val')
            ->setParameter('val', $value)
            ->getQuery()
            ->getOneOrNullResult()
        ;
    }
    */
}
