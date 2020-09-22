<?php
namespace IDea\Services;

/**
 * @name KeywordService
 * @author IDea Factory (jean-luc.a@ideafactory.fr) - June 2020
 * @version 1.0.0
 * @category Service
 * @abstract Obfuscate Doctrine complexity with a Facade
 */

use IDea\Core\ORM\EntityManager as EntityManager;
use IDea\Entities\MotsCles;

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
    
    /**
     * Return the first 20 keywords matching partial content
     * @return array
     */
    public function contains(string $partial): array {
       
        return $this->repository->fromName($partial);
    }
    
    /**
     * Commit the transaction
     */
    public function commit() {
        $this->entityManager->flush();
    }
}