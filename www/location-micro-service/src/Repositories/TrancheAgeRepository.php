<?php

namespace Ctb\Repositories;

use Ctb\Entities\TrancheAge;
use Doctrine\ORM\EntityRepository;
use Doctrine\Persistence\Mapping\ClassMetadata;
use Doctrine\ORM\EntityManagerInterface;

/**
 * @method TrancheAge|null find($id, $lockMode = null, $lockVersion = null)
 * @method TrancheAge|null findOneBy(array $criteria, array $orderBy = null)
 * @method TrancheAge[]    findAll()
 * @method TrancheAge[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class TrancheAgeRepository extends EntityRepository
{
    public function __construct(EntityManagerInterface $em, ClassMetadata $class)
    {
        parent::__construct($em, $class);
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
