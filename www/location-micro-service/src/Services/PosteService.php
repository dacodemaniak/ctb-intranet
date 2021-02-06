<?php
namespace Ctb\Services;

use Ctb\Services\Dto\PosteAddDto;
use IDea\Core\ORM\EntityManager as EntityManager;
use Ctb\Entities\Poste;
use Ctb\Services\Dto\Dto;
use Ctb\Services\Dto\PosteDto;


final class PosteService
{
    /**
     * Global Doctrine Entity Manager (persistence and more...)
     * @var Doctrine\ORM\EntityManager
     */
    private $entityManager;
    
    /**
     * Domaine repository (interface between physical database and our own logic)
     * @var \Ctb\Repositories\PosteRepository
     */
    private $repository;
    
    /**
     * Dto injection
     * @var PosteDto
     */
    private $dto;

    public function __construct(PosteDto $dto)
    {
        $this->repository = EntityManager::getEntityManager()->getRepository(Poste::class);
    }
    
    public function save(PosteAddDto $dto) {
        return $this->dto->transform($this->repository->add($dto->dto()));
    }
}

