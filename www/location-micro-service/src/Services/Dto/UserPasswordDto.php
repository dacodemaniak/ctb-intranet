<?php
namespace Ctb\Services\Dto;

use IDea\Core\Serializer\Transform\TransformInterface;
use IDea\Core\Helpers\HashHelper\Enigma;
use Ctb\Entities\User;

final class UserPasswordDto implements TransformInterface {
    
    /**
     * Doctrine Entity Manager
     * @var \Doctrine\ORM\EntityManager
     */
    private $entityManager;
    
    /**
     * User persistent entity
     * @var User
     */
    private $user;
    
    public function __construct() {
        $this->entityManager = \IDea\Core\ORM\EntityManager::getEntityManager()->getManager();
    }
    
    public function getUser(): User {
        return $this->user;
    }
    
    public function transform($dataset, $entity = null): ?array {
        $this->user = $this->entityManager->find(User::class, $dataset['id']);
        
        $passwordComponents = explode(' ', $dataset['password']);
        
        Enigma::setEnigmaKey($passwordComponents[2]);
        
        $this->user->setPassword(Enigma::decrypt($passwordComponents[1]));
        
        return null;
    }

}

