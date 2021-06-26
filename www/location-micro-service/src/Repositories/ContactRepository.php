<?php

namespace Ctb\Repositories;


use Doctrine\ORM\EntityRepository;
use Doctrine\Persistence\Mapping\ClassMetadata;
use Doctrine\ORM\EntityManagerInterface;

use Ctb\Entities\Contact;
use Ctb\Entities\Association;
use Doctrine\Common\Collections\Collection;

/**
 * @method Contact|null find($id, $lockMode = null, $lockVersion = null)
 * @method Contact|null findOneBy(array $criteria, array $orderBy = null)
 * @method Contact[]    findAll()
 * @method Contact[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class ContactRepository extends EntityRepository
{
    public function __construct(EntityManagerInterface $em, ClassMetadata $class) {
        parent::__construct($em, $class);
    }

    public function fromAssociation(int $id): Collection {
        // Get the Association
        $association = $this->_em->getRepository(Association::class)->find($id);
        return $association->getContacts();
        
    }
    
    public function remove(int $id): array {
        $entity = $this->find($id);
        
        if ($entity !== null) {
            $association = $entity->getAssociation();
            $association->removeContact($entity);
            
            $this->_em->remove($entity);
            
            $this->_em->flush();
            
            return [
                'message' => 'Le contact a bien été supprimé',
                'status' => 200
            ];
        }
        return [
            'message' => 'Aucun contact trouvé',
            'status' => 404
        ];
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
