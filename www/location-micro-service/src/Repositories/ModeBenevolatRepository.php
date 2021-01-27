<?php

namespace Ctb\Repository;

use Ctb\Entities\ModeBenevolat;
use Doctrine\ORM\EntityRepository;
use Doctrine\Persistence\Mapping\ClassMetadata;
use Doctrine\ORM\EntityManagerInterface;

/**
 * @method ModeBenevolat|null find($id, $lockMode = null, $lockVersion = null)
 * @method ModeBenevolat|null findOneBy(array $criteria, array $orderBy = null)
 * @method ModeBenevolat[]    findAll()
 * @method ModeBenevolat[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class ModeBenevolatRepository extends EntityRepository
{
    public function __construct(EntityManagerInterface $em, ClassMetadata $class)
    {
        parent::__construct($em, $class);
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
