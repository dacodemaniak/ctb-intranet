<?php
namespace Ctb\Fixtures;

use IDea\Core\ORM\Fixture\DataFixture;
use Ctb\Services\ModeBenevolatService;
use Ctb\Entities\ModeBenevolat;

final class ModeBenevolatFixture extends DataFixture {
    
    /**
     * Location service to handle database
     * @var \Ctb\Services\ModeBenevolatService
     */
    private $service;
    
    public function __construct(){
        $this->service = new ModeBenevolatService();
    }
    
    public function loadData(): array {
        $entity = new ModeBenevolat();
        $entity
            ->setCode("001")
            ->setLibelle("Récurrent");
        $this->service->save($entity);
        
        $entity = new ModeBenevolat();
        $entity
            ->setCode("002")
            ->setLibelle("Mission");
        $this->service->save($entity);
        
        $entity = new ModeBenevolat();
        $entity
            ->setCode("003")
            ->setLibelle("Ponctuel");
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

