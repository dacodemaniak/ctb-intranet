<?php
namespace IDea\Services;

/**
 * @name AssociationService
 * @author IDea Factory (jean-luc.a@ideafactory.fr) - Sept. 2020
 * @version 1.0.0
 * @category Services
 * @namespace IDea\Services
 *  Service provider for Association Repository
 */

use IDea\Core\ORM\EntityManager as EntityManager;
use IDea\Entities\Association;
use IDea\Services\Dto\AssociationDto;
use IDea\Services\Dto\AssociationAddDto;
use IDea\Kernel;

class AssociationService {
    /**
     * Global Doctrine Entity Manager (persistence and more...)
     * @var Doctrine\ORM\EntityManager
     */
    private $entityManager;
    
    /**
     * Domaine repository (interface between physical database and our own logic)
     * @var IDea\Repositories\DomaineRepository
     */
    private $repository;
    
    /**
     * Data Transformation Service for Associations (auto injected)
     * @var AssociationDto
     */
    private $dto;
    
    public function __construct(AssociationDto $dto){
        $this->entityManager = EntityManager::getEntityManager()->getManager();
        $this->repository = EntityManager::getEntityManager()->getRepository(Association::class);
    }
    
    /**
     * Get Association list with few columns
     * Deserialize results according Api annotations
     * @return array
     */
    public function shortList(): array {
        $results = $this->repository->shortList();
        
        // Deserialize results according Api settings
        if (count($results)) {
            return $this->dto->transform($results);
        }
        
        return $results;
    }
    
    public function save(\Idea\Core\Http\Request\Request $request): array {
        $dto = new AssociationAddDto();
        
        $results = $this->repository->add($dto->transform($request->body->getBody()));
        
        return $this->dto->transform($results);
    }
}

