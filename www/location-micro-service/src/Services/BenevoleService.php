<?php
namespace Ctb\Services;

use IDea\Core\ORM\EntityManager as EntityManager;
use Ctb\Services\Dto\BenevoleAddDto;
use Ctb\Services\Dto\BenevoleUpdDto;
use Ctb\Entities\Benevole;
use Ctb\Services\Dto\BenevoleDto;
use Ctb\Services\Dto\BenevoleOrientationDto;

final class BenevoleService {
    /**
     * Global Doctrine Entity Manager (persistence and more...)
     * @var \Doctrine\ORM\EntityManager
     */
    private $entityManager;
    
    /**
     * Domaine repository (interface between physical database and our own logic)
     * @var \Ctb\Repositories\BenevoleRepository
     */
    private $repository;
    
    /**
     * Dto injection
     * @var BenevoleAddDto
     */
    private $dto;
    
    public function __construct(BenevoleDto $dto) {
        $this->entityManager = EntityManager::getEntityManager()->getManager();
        $this->repository = EntityManager::getEntityManager()->getRepository(Benevole::class);
    }
    
    public function all(): array {
        $results = $this->repository->all();
        
        // Deserialize results according Api settings
        if (count($results)) {
            return $this->dto->transform($results);
        }
        
        return $results;
    }
    
    public function one(int $id): array {
        return $this->dto->transform($this->repository->one($id));    
    }
    
    public function addOrientation(BenevoleOrientationDto $dto): array {
        return $this->repository->addOrientation($dto->dto());    
    }
    
    
    public function save(BenevoleAddDto $dto) {
        $this->repository->add($dto);
        
        return [
            'message' => 'Les données du bénévole ont bien été enregistrées.'
        ];
    }
    
    public function update(BenevoleUpdDto $dto) {
        $this->repository->update($dto);
        
        return [
            'message' => 'Les données du bénévole ont bien été enregistrées.'
        ];
    }
    
    public function remove(int $id) {
        $benevole = $this->repository->find($id);
        $benevole->resetOrientations();
        $this->entityManager->remove($benevole);
        $this->entityManager->flush();
    }
    
    public function byKeywords(string $keyword): array {
        $results = $this->repository->all();
        
        $founded = [];
        
        // Loop over all Benevoles to find keywords in :
        //  - nom,
        //  - objet,
        //  - Mots-clés
        foreach ($results as $benevole) {
            $found = false;
            
            if (stripos($benevole->getNom(), $keyword) !== false) {
                $found = true;
            }
            
            if (stripos($benevole->getPrenom(), $keyword) !== false) {
                $found = true;
            }
            
            
            if ($found) {
                $founded[] = ['id' => $benevole->getId()];
            }
        }
        
        return $founded;
    }
}

