<?php
namespace Ctb\Fixtures;

use IDea\Core\ORM\Fixture\DataFixture;
use Ctb\Services\TrancheAgeService;
use Ctb\Entities\TrancheAge;

final class TrancheAgeFixture extends DataFixture {
    
    /**
     * Location service to handle database
     * @var \Ctb\Services\ModeBenevolatService
     */
    private $service;
    
    public function __construct(){
        $this->service = new TrancheAgeService();
    }
    
    public function loadData(): array {
        $entity = new TrancheAge();
        
        $entity
            ->setCode("001");

        $entity->setLibelle("Moins de 25 ans");
        $entity->setTrancheInferieure(0)
            ->setTrancheSuperieure(25);
        $this->service->save($entity);
        
        $entity = new TrancheAge();
        $entity
            ->setCode("002")
            ->setLibelle("Entre 25 et 40 ans")
            ->setTrancheInferieure(25)
            ->setTrancheSuperieure(40);
        $this->service->save($entity);
        
        $entity = new TrancheAge();
        $entity
            ->setCode("003")
            ->setLibelle("De 40 à 55 ans")
            ->setTrancheInferieure(40)
            ->setTrancheSuperieure(55);
        $this->service->save($entity);
        
        $entity = new TrancheAge();
        $entity
            ->setCode("003")
            ->setLibelle("Plus de 55 ans")
            ->setTrancheInferieure(55)
            ->setTrancheSuperieure(99);
        $this->service->save($entity);
        
        if (!$this->noCommit) {
            $this->service->commit();
            $info = ['Database was sync', 'colored'];
        } else {
            $info = ['--dry-run mean database was not sync', 'colored'];
        }
        
        return [
            ['Domaine datas was updated', 'colored'],
            $info
        ];
    }
}

