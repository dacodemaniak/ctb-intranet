<?php

namespace Ctb\Repositories;

use Ctb\Entities\ModeBenevolat;
use Doctrine\ORM\EntityRepository;
use Doctrine\Persistence\Mapping\ClassMetadata;
use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\QueryBuilder;
use IDea\Core\Annotations\Readers\ApiReader;
use IDea\Core\Http\Request\Request;
use IDea\Kernel;

/**
 * @method ModeBenevolat|null find($id, $lockMode = null, $lockVersion = null)
 * @method ModeBenevolat|null findOneBy(array $criteria, array $orderBy = null)
 * @method ModeBenevolat[]    findAll()
 * @method ModeBenevolat[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class ModeBenevolatRepository extends EntityRepository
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
        
        $this->class = ModeBenevolat::class;
        $this->alias = 'mb';
    }

    
    /**
     * Returns all of Domaine
     * @return array
     */
    public function all(): array {
        $query = $this->setQuery()->getQuery();
        
        try {
            return $query->execute();
        } catch (\Doctrine\ORM\Query\QueryException $e) {
            return [];
        }
    }
    
    public function byCode(string $code): array {
        return $this->findBy(['code' => $code]);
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
    //  * @return ModeBenevolat[] Returns an array of ModeBenevolat objects
    //  */
    /*
    public function findByExampleField($value)
    {
        return $this->createQueryBuilder('m')
            ->andWhere('m.exampleField = :val')
            ->setParameter('val', $value)
            ->orderBy('m.id', 'ASC')
            ->setMaxResults(10)
            ->getQuery()
            ->getResult()
        ;
    }
    */

    /*
    public function findOneBySomeField($value): ?ModeBenevolat
    {
        return $this->createQueryBuilder('m')
            ->andWhere('m.exampleField = :val')
            ->setParameter('val', $value)
            ->getQuery()
            ->getOneOrNullResult()
        ;
    }
    */
}
