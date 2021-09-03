<?php
namespace Ctb\Services;

use Ctb\Services\Dto\PosteAddDto;
use IDea\Core\ORM\EntityManager as EntityManager;
use Ctb\Entities\Poste;
use Ctb\Services\Dto\Dto;
use Ctb\Services\Dto\PosteDto;
use Ctb\Services\Dto\PosteUpdDto;
use Ctb\Entities\Association;


final class PosteService
{
    /**
     * Global Doctrine Entity Manager (persistence and more...)
     * @var \Doctrine\ORM\EntityManager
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
    
    public function all(): array {
        return $this->dto->transform($this->repository->getPostes());
    }
    
    public function byAssociation(int $associationId): array {
        return $this->dto->transform(
            $this->repository->getAssociationPostes($associationId)    
        );    
    }
    
    public function one(int $id): array {
        return $this->dto->transform($this->repository->one($id));
    }
    
    public function asEntity(int $id): Poste {
        return $this->repository->find($id);
    }
    
    public function save(PosteAddDto $dto) {
        return $this->dto->transform($this->repository->add($dto->dto()));
    }
    
    public function update(PosteUpdDto $dto): array {
        $this->repository->update($dto->dto());
        
        return ['status' => 'Poste was updated'];
    }
    
    public function remove(int $id) {
        $entityManager = EntityManager::getEntityManager()->getManager();
        
        $poste = $this->repository->find($id);
        
        $entityManager->remove($poste);
        $entityManager->flush();
    }
}

