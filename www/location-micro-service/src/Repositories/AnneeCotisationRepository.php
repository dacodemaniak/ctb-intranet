<?php

namespace Ctb\Repositories;

use Ctb\Entities\AnneeCotisation;
use IDea\Core\ORM\Repository\CommonRepository;
use Doctrine\Persistence\Mapping\ClassMetadata;
use Doctrine\ORM\EntityManagerInterface;

/**
 * @method AnneeCotisation|null find($id, $lockMode = null, $lockVersion = null)
 * @method AnneeCotisation|null findOneBy(array $criteria, array $orderBy = null)
 * @method AnneeCotisation[]    findAll()
 * @method AnneeCotisation[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class AnneeCotisationRepository extends CommonRepository
{
    public function __construct(EntityManagerInterface $em, ClassMetadata $class)
    {
        parent::__construct($em, $class);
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
