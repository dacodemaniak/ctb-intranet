<?php
namespace Ctb\Services;

use \Ctb\Repositories\OrientationRepository;
use IDea\Core\ORM\EntityManager;
use Ctb\Entities\Orientation;
use Ctb\Services\Dto\OrientationDto;

final class OrientationService {

    /**
     * Domaine repository (interface between physical database and our own logic)
     * @var \Ctb\Repositories\OrientationRepository
     */
    private $repository;
    
    /**
     * 
     * @var Ctb\Services\Dto\OrientationDto
     */
    private $dto;
    
    public function __construct(OrientationDto $dto) {
        $this->repository = EntityManager::getEntityManager()->getRepository(Orientation::class);
    }
    
    public function all(): array {
        return $this->dto->transform($this->repository->findAll());
    }
    
    public function save(Orientation $orientation): array {
        try {
            EntityManager::getEntityManager()->getManager()->persist($orientation);
            EntityManager::getEntityManager()->getManager()->flush();
            return [
                'message' => 'L\'orientation a bien été mise à jour',
                'status' => 201
            ];
        } catch(\Exception $e) {
            return [
                'message' => $e->getMessage(),
                'status' => 400
            ];
        }
    }
}

