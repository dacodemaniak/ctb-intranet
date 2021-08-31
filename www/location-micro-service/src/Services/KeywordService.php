<?php
namespace Ctb\Services;

/**
 * @name KeywordService
 * @author IDea Factory (jean-luc.a@ideafactory.fr) - June 2020
 * @version 1.0.0
 * @category Service
 * @abstract Obfuscate Doctrine complexity with a Facade
 */

use IDea\Core\ORM\EntityManager as EntityManager;
use Ctb\Entities\MotsCles;

class KeywordService {
    /**
     * Global Doctrine Entity Manager (persistence and more...)
     * @var Doctrine\ORM\EntityManager
     */
    private $entityManager;
    
    /**
     * Location repository (interface between physical database and our own logic)
     * @var IDea\Repositories\LocationRepository
     */
    private $repository;
    
    public function __construct(){
        $this->entityManager = EntityManager::getEntityManager()->getManager();
        $this->repository = EntityManager::getEntityManager()->getRepository(MotsCles::class);
    }
    
    public function all(): array {
        return $this->repository->all();    
    }
    
    public function byCode(string $code): array {
        return $this->repository->byCode($code);
    }
    
    public function one(int $id): MotsCles {
        return $this->repository->find($id);
    }
    
    public function toggleStatus(int $id): MotsCles {
        $entity = $this->repository->find($id);
        $entity->setIsActive(!$entity->getIsActive());
        $this->save($entity);
        $this->commit();
        
        return $entity;
    }
    
    /**
     * Return the first 20 keywords matching partial content
     * @return array
     */
    public function contains(string $partial): array {
       
        return $this->repository->fromName($partial);
    }
    
    /**
     * Insert or update a location
     *
     * @param MotsCles $entity
     */
    public function save(MotsCles $entity) {
        $this->entityManager->persist($entity);
    }
    
    /**
     * Commit the transaction
     */
    public function commit() {
        $this->entityManager->flush();
    }
}