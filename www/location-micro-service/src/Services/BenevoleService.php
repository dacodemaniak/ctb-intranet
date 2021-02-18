<?php
namespace Ctb\Services;

use IDea\Core\ORM\EntityManager as EntityManager;
use Ctb\Services\Dto\BenevoleAddDto;
use Ctb\Entities\Benevole;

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
    
    public function __construct() {
        $this->repository = EntityManager::getEntityManager()->getRepository(Benevole::class);
    }
    
    public function save(BenevoleAddDto $dto) {
        $this->repository->add($dto);
        
        return [
            'message' => 'Les données du bénévole ont bien été enregistrées.'
        ];
    }
}

