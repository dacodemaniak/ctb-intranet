<?php
namespace Ctb\Services;

use IDea\Core\ORM\EntityManager as EntityManager;
use Ctb\Entities\Adresse;
use Ctb\Services\Dto\AdresseDto;
use IDea\Core\Helpers\ArrayHelper\ArrayHelper;

class AdresseService {

    /**
     * Global Doctrine Entity Manager (persistence and more...)
     * @var \Doctrine\ORM\EntityManager
     */
    private $entityManager;
    
    /**
     * Contact repository (interface between physical database and our own logic)
     * @var \Ctb\Repositories\AdresseRepository
     */
    private $repository;
    
    /**
     * Data Transformation Service for Associations (auto injected)
     * @var AdresseDto
     */
    private $dto;
    
    public function __construct(AdresseDto $dto) {
        $this->entityManager = EntityManager::getEntityManager()->getManager();
        $this->repository = EntityManager::getEntityManager()->getRepository(Adresse::class);
    }
    
    public function allCities(): array {
        $results = $this->repository->allSiege();
        
        $transform = $this->dto->transform($results);
        
        $helper = new ArrayHelper();
        
        return $helper->unique($transform, ['codePostal', 'ville']);
        
    }
    
    /**
     * Get a complete list of contact from Association id
     * @param int $id
     * @return array
     */
    public function byAssociationId(int $id): array {
        $results = $this->repository->fromAssociation($id);
        
        return $this->dto->transform($results);
    }
    
    public function save($adresse): array {
        try {
            $this->entityManager->persist($adresse);
            $this->entityManager->flush();
            return [
                "status" => 200,
                "message" => $this->dto->transform($adresse)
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
}

