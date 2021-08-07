<?php
namespace Ctb\Services;

use IDea\Core\ORM\EntityManager as EntityManager;
use IDea\Core\Helpers\HashHelper\Enigma;
use IDea\Core\Http\Request\Request;

use Ctb\Entities\User;
use Ctb\Services\Dto\UserDto;
use Ctb\Services\AssociationService;
use Ctb\Services\Dto\AssociationDto;
use Ctb\Services\Dto\UserListDto;

class UserService {
    /**
     * Global Doctrine Entity Manager (persistence and more...)
     * @var \Doctrine\ORM\EntityManager
     */
    private $entityManager;
    
    /**
     * Domaine repository (interface between physical database and our own logic)
     * @var \Ctb\Repositories\DomaineRepository
     */
    private $repository;
    
    /**
     * Data Transformation Service for User (auto injected)
     * @var UserDto
     */
    private $dto;
    
    public function __construct(UserDto $dto) {
        $this->entityManager = EntityManager::getEntityManager()->getManager();
        $this->repository = EntityManager::getEntityManager()->getRepository(User::class);
    }
    
    public function register(array $dto): ?array {
        $passwordComponents = explode(' ', $dto['password']);
        
        Enigma::setEnigmaKey($passwordComponents[2]);
        
        $enigmaDecrypted = Enigma::decrypt($passwordComponents[1]);
        
        $user = new User();
        
        $user
            ->setUsername($dto['username'])
            ->setEmail($dto['email'])
            ->setPassword($enigmaDecrypted);
        
        // Special consideration for Association
        if (array_key_exists('association', $dto)) {
            $associationService = new AssociationService(new AssociationDto());
            $user->setAssociation($associationService->entityById($dto['association']['id']));
        }
            
        $result = $this->repository->save($user);
        
        
        if ($result instanceof User) {
            return $this->dto->transform($this->repository->save($user));
        }
        
        return null;
        
    }
    
    public function registerAccount(User $user): ?array {
        $result = $this->repository->save($user);
        
        
        if ($result instanceof User) {
            return $this->dto->transform($this->repository->save($user));
        }
        
        return null;
    }
    
    public function findUser(string $username): ?User {
        return $this->repository->byName($username);
    }
    
    public function byId(int $id): ?User {
        return $this->repository->byId($id);
    }
    
    /**
     * Fetch all users and filter administrators
     * @return User[]
     */
    public function all(): array {
        $dto = new UserListDto();
        return $dto->transform($this->repository->all());
        
    }
    
    /**
     * Insert or update a User
     *
     * @param User $entity
     */
    public function save(User $entity) {
        $this->entityManager->persist($entity);
    }
    
    public function update(User $entity): array {
        try {
            $entity = $this->entityManager->persist($entity);
            $this->commit();
            return [
                'message' => 'Les données ont bien été mises à jour',
                'status' => 200
            ];
        } catch (\Exception $e) {
            return [
                'message' => $e->getMessage(),
                'status' => 500
            ];
        }
    }
    /**
     * Commit the transaction
     */
    public function commit() {
        $this->entityManager->flush();
    }
}

