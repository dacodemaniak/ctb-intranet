<?php

namespace IDea\Repositories;

use IDea\Entities\AnneeCotisation;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/**
 * @method AnneeCotisation|null find($id, $lockMode = null, $lockVersion = null)
 * @method AnneeCotisation|null findOneBy(array $criteria, array $orderBy = null)
 * @method AnneeCotisation[]    findAll()
 * @method AnneeCotisation[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class AnneeCotisationRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, AnneeCotisation::class);
    }

    // /**
    //  * @return AnneeCotisation[] Returns an array of AnneeCotisation objects
    //  */
    /*
    public function findByExampleField($value)
    {
        return $this->createQueryBuilder('a')
            ->andWhere('a.exampleField = :val')
            ->setParameter('val', $value)
            ->orderBy('a.id', 'ASC')
            ->setMaxResults(10)
            ->getQuery()
            ->getResult()
        ;
    }
    */

    /*
    public function findOneBySomeField($value): ?AnneeCotisation
    {
        return $this->createQueryBuilder('a')
            ->andWhere('a.exampleField = :val')
            ->setParameter('val', $value)
            ->getQuery()
            ->getOneOrNullResult()
        ;
    }
    */
}
