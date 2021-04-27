<?php

namespace Ctb\Repositories;


use Doctrine\ORM\EntityRepository;
use Doctrine\Persistence\Mapping\ClassMetadata;
use Doctrine\ORM\EntityManagerInterface;

use Ctb\Entities\Accueillant;
use Ctb\Entities\User;
use Doctrine\Common\Collections\Collection;

/**
 * @method Contact|null find($id, $lockMode = null, $lockVersion = null)
 * @method Contact|null findOneBy(array $criteria, array $orderBy = null)
 * @method Contact[]    findAll()
 * @method Contact[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class AccueillantRepository extends EntityRepository
{
    public function __construct(EntityManagerInterface $em, ClassMetadata $class) {
        parent::__construct($em, $class);
    }

    public function all(): array {
        return $this->findAll();
    }
    
    public function one(int $id): Accueillant {
        return $this->find($id);
    }
    
    public function fromUser(int $id): Accueillant {
        // Get the Association
        $user = $this->_em->getRepository(User::class)->find($id);
        return $user->getAccueillant();
        
    }
    
    public function add(Accueillant $entity): Accueillant {
        $this->_em->persist($entity);
        $this->_em->flush();
        
        return $entity;
    }

    public function byCode(string $code): ?Accueillant {
        return $this->findOneBy(['code' => $code]);
    }
    
    // /**
    //  * @return Contact[] Returns an array of Contact objects
    //  */
    /*
    public function findByExampleField($value)
    {
        return $this->createQueryBuilder('c')
            ->andWhere('c.exampleField = :val')
            ->setParameter('val', $value)
            ->orderBy('c.id', 'ASC')
            ->setMaxResults(10)
            ->getQuery()
            ->getResult()
        ;
    }
    */

    /*
    public function findOneBySomeField($value): ?Contact
    {
        return $this->createQueryBuilder('c')
            ->andWhere('c.exampleField = :val')
            ->setParameter('val', $value)
            ->getQuery()
            ->getOneOrNullResult()
        ;
    }
    */
}
