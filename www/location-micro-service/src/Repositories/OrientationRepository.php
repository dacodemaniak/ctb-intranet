<?php

namespace Ctb\Repositories;

use Ctb\Entities\Orientation;
use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\EntityRepository;
use Doctrine\Persistence\Mapping\ClassMetadata;
use IDea\Core\Http\Request\Request;
use IDea\Kernel;

/**
 * @method Orientation|null find($id, $lockMode = null, $lockVersion = null)
 * @method Orientation|null findOneBy(array $criteria, array $orderBy = null)
 * @method Orientation[]    findAll()
 * @method Orientation[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class OrientationRepository extends EntityRepository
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
    
    public function hasDependency(int $id): bool {
        $queryStatement = "SELECT o FROM \Ctb\Entities\Orientation o JOIN o.poste p WHERE p.id = :id";
        
        $query = $this->_em->createQuery($queryStatement);
        $query->setParameter('id', $id);
        
        if ($query->getResult()) {
            return true;
        }
        return false;
        
    }
}
