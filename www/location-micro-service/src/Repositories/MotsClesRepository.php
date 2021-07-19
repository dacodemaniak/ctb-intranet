<?php

namespace Ctb\Repositories;

use Ctb\Entities\MotsCles;
use Doctrine\ORM\EntityRepository;
use Doctrine\Persistence\Mapping\ClassMetadata;
use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\QueryBuilder;
use IDea\Core\Annotations\Readers\ApiReader;
use IDea\Core\Http\Request\Request;
use IDea\Kernel;
use IDea\Core\ORM\Repository\CommonRepository;
/**
 * @method MotsCles|null find($id, $lockMode = null, $lockVersion = null)
 * @method MotsCles|null findOneBy(array $criteria, array $orderBy = null)
 * @method MotsCles[]    findAll()
 * @method MotsCles[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class MotsClesRepository extends CommonRepository
{
    
    public function __construct(EntityManagerInterface $em, ClassMetadata $class)
    {
        parent::__construct($em, $class);
        
        $this->request = Kernel::create()->getRequest();
        
        parent::__construct($em, $class);
        
        $this->class = MotsCles::class;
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
        } catch (\Doctrine\ORM\Query\QueryException $e) {
            echo $e->getMessage();
            return [];
        }
    }
    
    // /**
    //  * @return MotsCles[] Returns an array of MotsCles objects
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
    public function findOneBySomeField($value): ?MotsCles
    {
        return $this->createQueryBuilder('m')
            ->andWhere('m.exampleField = :val')
            ->setParameter('val', $value)
            ->getQuery()
            ->getOneOrNullResult()
        ;
    }
    */
    
    /**
     * Query database against keywords containing partial content
     * @param string $partial
     * @return array
     */
    public function fromName(string $partial): array {
        $queryBuilder = $this->query()
        ->where('m.motCle LIKE :partial')
        ->setFirstResult(0)
        ->setMaxResults(20)
        ->setParameter('partial', '%' . $partial . '%');
        
        $query = $queryBuilder->getQuery();
        
        try {
            return $query->execute();
        } catch (\Doctrine\ORM\Query\QueryException $e) {
            return [];
        }
    }
    
    /**
     * Sets the query prototype
     * @return QueryBuilder
     */
    private function query(): QueryBuilder {
        $queryBuilder = $this->_em->createQueryBuilder('m');
        
        // Read API annotations
        $apiReader = new ApiReader(MotsCles::class);
        $annotations = $apiReader->read()->getPropertyAnnotations();
        
        // Create the select string from annotations
        foreach ($annotations as $property => $annotation) {
            if ($annotation !== null) {
                if ($this->request->getMatchingRoute()->check($annotation)) {
                    $queryBuilder->addSelect('m.' . $property);
                }
            }
        }
        
        $queryBuilder
        ->from(MotsCles::class, 'm')
        ->orderBy('m.motCle');
        
        return $queryBuilder;
        
    }
}
