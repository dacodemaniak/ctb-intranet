<?php
namespace Ctb\Repositories;

use Ctb\Entities\Association;
use Doctrine\ORM\EntityRepository;
use Doctrine\Persistence\Mapping\ClassMetadata;
use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\QueryBuilder;
use Doctrine\ORM\Query\Expr\Join;
use IDea\Core\Annotations\Readers\ApiReader;
use IDea\Core\Http\Request\Request;
use Ctb\Repositories\DomaineRepository;

use IDea\Kernel;
use Ctb\Entities\User;

class UserRepository extends EntityRepository {
    
    /**
     * Instance of the current Request
     * @var Request
     */
    private $request;
    
    public function __construct(EntityManagerInterface $em, ClassMetadata $class) {
        parent::__construct($em, $class);
        
        $this->request = Kernel::create()->getRequest();
    }
    
    public function all(): array {
        return $this->findAll();
    }
    
    /**
     * Get User from his username
     * 
     * @param string $username
     * @return User|NULL
     */
    public function byName(string $username): ?User {
        return $this->findOneBy(['username' => $username]);
    }
    
    public function byId(int $id): ?User {
        return $this->find($id);    
    }
    
    public function save(User $entity): ?User {
        try {
            $this->_em->persist($entity);
            
            $this->_em->flush();
            
            return $entity;
            
        } catch (\Doctrine\ORM\ORMInvalidArgumentException $e) {
            return null;
            
        } catch(\Doctrine\ORM\ORMException $e) {
            return null;
        }

    }
}

