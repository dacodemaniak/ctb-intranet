<?php
namespace Ctb\Services;

use IDea\Core\ORM\EntityManager as EntityManager;
use Ctb\Entities\Contact;
use Ctb\Services\Dto\AccueillantDto;
use Ctb\Entities\Accueillant;
use Ctb\Services\Reducers\AccueillantReducer;

class AccueillantService {

    /**
     * Global Doctrine Entity Manager (persistence and more...)
     * @var \Doctrine\ORM\EntityManager
     */
    private $entityManager;
    
    /**
     * Contact repository (interface between physical database and our own logic)
     * @var \Ctb\Repositories\ContactRepository
     */
    private $repository;
    
    /**
     * Data Transformation Service for Associations (auto injected)
     * @var AccueillantDto
     */
    private $dto;
    
    public function __construct(AccueillantDto $dto) {
        $this->entityManager = EntityManager::getEntityManager()->getManager();
        $this->repository = EntityManager::getEntityManager()->getRepository(Accueillant::class);
    }
    
    public function all(): array {
        $results = $this->repository->all();
        
        // Deserialize results according Api settings
        if (count($results)) {
            return $this->dto->transform($results);
        }
        
        return $results;
    }
    
    public function shortList(): array {
        return $this->active();
    }
    
    public function active(): array {
        $results = $this->repository->all();
        
        // Deserialize results according Api settings
        if (count($results)) {
            $accueillants = $this->dto->transform($results);
            return array_filter($accueillants, [new AccueillantReducer(), 'isActive']);
        }
        
        return $results;
    }
    
    public function one(int $id): array {
        $results = $this->repository->one($id);
        
        // Deserialize results according Api settings
        if ($results) {
            return $this->dto->transform($results);
        }
        
        return $results;
    }
    
    public function byCode(string $code): array {
        $result = $this->repository->byCode($code);
        
        if ($result !== null) {
            return [
                'message' => 'Accueillant code already used',
                'status' => 409
            ];
        }
        
        return [
            'message' => 'Code available',
            'status' => 200
        ];
    }
    
    /**
     * Get a complete list of contact from Association id
     * @param int $id
     * @return array
     */
    public function byUserId(int $id): array {
        $results = $this->repository->fromUser($id);
        
        return $this->dto->transform($results);
    }
    
    public function save($entity): array {
        try {
            $this->entityManager->persist($entity);
            $this->entityManager->flush();
            return [
                "status" => 200,
                "message" => $this->dto->transform($entity)
            ];
        } catch (\Doctrine\ORM\ORMInvalidArgumentException $e) {
            return [
                "status" => 500,
                "message" => $e->getMessage()
            ];
            
        } catch (\Doctrine\ORM\ORMException $e) {
            return [
                "status" => 500,
                "message" => $e->getMessage()
            ];
        }
    }
    
    public function delete(int $id): array {
        $entity = $this->repository->one($id);
        $entity->setIsActive(false);
        
        return $this->save($entity);
    }
}

