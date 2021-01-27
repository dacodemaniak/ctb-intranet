<?php

namespace Ctb\Repositories;

use Ctb\Entities\TypePublic;
use Doctrine\ORM\EntityRepository;
use Doctrine\Persistence\Mapping\ClassMetadata;
use Doctrine\ORM\EntityManagerInterface;

/**
 * @method TypePublic|null find($id, $lockMode = null, $lockVersion = null)
 * @method TypePublic|null findOneBy(array $criteria, array $orderBy = null)
 * @method TypePublic[]    findAll()
 * @method TypePublic[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class TypePublicRepository extends EntityRepository
{
    public function __construct(EntityManagerInterface $em, ClassMetadata $class)
    {
        parent::__construct($em, $class);
    }

    // /**
    //  * @return TypePublic[] Returns an array of TypePublic objects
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
    public function findOneBySomeField($value): ?TypePublic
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
