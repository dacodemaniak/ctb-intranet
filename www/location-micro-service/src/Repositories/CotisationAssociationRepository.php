<?php

namespace IDea\Repositories;

use IDea\Entities\AnneeCotisation;
use IDea\Entities\Association;
use Doctrine\ORM\EntityRepository;
use Doctrine\Persistence\Mapping\ClassMetadata;
use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\QueryBuilder;
use IDea\Core\Annotations\Readers\ApiReader;
use IDea\Core\Http\Request\Request;
use IDea\Kernel;

/**
 * @method Domaine|null find($id, $lockMode = null, $lockVersion = null)
 * @method Domaine|null findOneBy(array $criteria, array $orderBy = null)
 * @method Domaine[]    findAll()
 * @method Domaine[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class CotisationAssociationRepository extends EntityRepository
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
}
