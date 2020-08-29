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
     * Gamer repository (interface between physical database and our own logic)
     * @var IDea\Repositories\LocationRepository
     */
    private $repository;
    
    public function __construct(){
        $this->entityManager = EntityManager::getEntityManager()->getManager();
        $this->repository = EntityManager::getEntityManager()->getRepository(Location::class);
    }
    
    /**
     * Return all last five gamers from the database
     * @return array
     */
    public function all(): array {
        $gamers = $this->repository->lastGamers();
        
        $array = [];
        
        foreach($gamers as $gamer) {
            $array[] = [
                "id" => $gamer->getId(),
                "name" => $gamer->getName()
            ];
        }
        
        return $array;
    }
    
    public function save(Location $location): Location {
        $this->entityManager->persist($location);
        $this->entityManager->flush(); // Effectively close the transaction with a commit
        
        return $gamer;
    }
}