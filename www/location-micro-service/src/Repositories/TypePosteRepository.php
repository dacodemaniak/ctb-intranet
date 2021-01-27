<?php

namespace Ctb\Repositories;

use Ctb\Entities\TypePoste;
use Doctrine\ORM\EntityRepository;
use Doctrine\Persistence\Mapping\ClassMetadata;
use Doctrine\ORM\EntityManagerInterface;

/**
 * @method TypePoste|null find($id, $lockMode = null, $lockVersion = null)
 * @method TypePoste|null findOneBy(array $criteria, array $orderBy = null)
 * @method TypePoste[]    findAll()
 * @method TypePoste[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class TypePosteRepository extends EntityRepository
{
    public function __construct(EntityManagerInterface $em, ClassMetadata $class)
    {
        parent::__construct($em, $class);
    }

    // /**
    //  * @return TypePoste[] Returns an array of TypePoste objects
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
    public function findOneBySomeField($value): ?TypePoste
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
