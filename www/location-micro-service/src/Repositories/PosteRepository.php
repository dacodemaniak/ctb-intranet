<?php

namespace Ctb\Repositories;

use Ctb\Entities\Poste;
use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\EntityRepository;
use Doctrine\Persistence\Mapping\ClassMetadata;
use IDea\Core\Http\Request\Request;
use IDea\Kernel;
use Ctb\Services\Dto\PosteAddDto;
use Ctb\Entities\Association;

/**
 * @method Poste|null find($id, $lockMode = null, $lockVersion = null)
 * @method Poste|null findOneBy(array $criteria, array $orderBy = null)
 * @method Poste[]    findAll()
 * @method Poste[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class PosteRepository extends EntityRepository
{
    
    /**
     * Instance of the current Request
     * @var Request
     */
    private $request;
    
    public function __construct(EntityManagerInterface $em, ClassMetadata $class)
    {
        parent::__construct($em, $class);
        
        $this->request = Kernel::create()->getRequest();
    }

    public function add(Poste $dto) {
        $this->_em->persist($dto);
        $this->_em->flush();
        
        return $dto;
    }
    
    public function getAssociationPostes(int $associationId) {
        $queryStatement = "SELECT p, tp 
            FROM \Ctb\Entities\Poste p JOIN p.type tp JOIN p.association a
            WHERE a.id = :associationId
        ";
        
        $query = $this->_em->createQuery($queryStatement);
        $query->setParameter('associationId', $associationId);
        
        return $query->getResult();
        
    }
    
    public function getPostes() {
        return $this->findAll();
    }
    
    // /**
    //  * @return Poste[] Returns an array of Poste objects
    //  */
    /*
    public function findByExampleField($value)
    {
        return $this->createQueryBuilder('p')
            ->andWhere('p.exampleField = :val')
            ->setParameter('val', $value)
            ->orderBy('p.id', 'ASC')
            ->setMaxResults(10)
            ->getQuery()
            ->getResult()
        ;
    }
    */

    /*
    public function findOneBySomeField($value): ?Poste
    {
        return $this->createQueryBuilder('p')
            ->andWhere('p.exampleField = :val')
            ->setParameter('val', $value)
            ->getQuery()
            ->getOneOrNullResult()
        ;
    }
    */
}
