<?php
namespace Ctb\Services;

/**
 * @name TypePublicService
 * @author IDea Factory (jean-luc.a@ideafactory.fr) - Sept. 2020
 * @version 1.0.0
 * @category Service
 * @namespace IDea\Service
 *  Service provider for Domaine Repository
 */

use IDea\Core\ORM\EntityManager as EntityManager;
use Ctb\Entities\TypePublic;

class TypePublicService {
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
    
    public function __construct(){
        $this->entityManager = EntityManager::getEntityManager()->getManager();
        $this->repository = EntityManager::getEntityManager()->getRepository(TypePublic::class);
    }
    
    /**
     * Return all of domaine
     * @return array
     */
    public function all(): array {
        
        return $this->repository->all();
    }
    
    public function one(int $id): TypePublic {
        return $this->repository->find($id);
    }
    
    public function byCode(string $code): array {
        return $this->repository->byCode($code);
    }
    
    public function toggleStatus(int $id): TypePublic {
        $entity = $this->repository->find($id);
        $entity->setIsActive(!$entity->getIsActive());
        $this->save($entity);
        $this->commit();
        
        return $entity;
    }
    
    /**
     * Insert or update a location
     *
     * @param Location $location
     */
    public function save(TypePublic $entity) {
        $this->entityManager->persist($entity);
    }
    
    /**
     * Commit the transaction
     */
    public function commit() {
        $this->entityManager->flush();
    }
}

