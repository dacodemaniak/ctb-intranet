<?php
namespace IDea\Services;

/**
 * @name LocationService
 * @author IDea Factory (jean-luc.a@ideafactory.fr) - June 2020
 * @version 1.0.0
 * @category Service
 * @abstract Obfuscate Doctrine complexity with a Facade
 */

use IDea\Core\ORM\EntityManager as EntityManager;
use IDea\Entities\Location;

class LocationService {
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
        $this->repository = EntityManager::getEntityManager()->getRepository(Location::class);
    }
    
    /**
     * Return the first 20 locations matching partial content
     * @return array
     */
    public function all(string $partial): array {
       
        return $this->repository->fromLocationName($partial);
    }
    
    /**
     * Return locations matching the given zipCode
     * @param string $zipCode
     * @return array
     */
    public function zipCode(string $zipCode): array {
        return $this->repository->fromZipCode($zipCode);    
    }
    
    /**
     * Insert or update a location
     * 
     * @param Location $location
     */
    public function save(Location $location) {
        $this->entityManager->persist($location);
    }
    
    /**
     * Commit the transaction
     */
    public function commit() {
        $this->entityManager->flush();
    }
}