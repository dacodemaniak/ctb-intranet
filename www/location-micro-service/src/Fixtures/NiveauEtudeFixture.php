<?php
namespace Ctb\Fixtures;

use IDea\Core\ORM\Fixture\DataFixture;
use Ctb\Services\NiveauEtudeService;
use Ctb\Entities\NiveauEtude;

final class NiveauEtudeFixture extends DataFixture {
    
    /**
     * Location service to handle database
     * @var \Ctb\Services\ModeBenevolatService
     */
    private $service;
    
    public function __construct(){
        $this->service = new NiveauEtudeService();
    }
    
    public function loadData(): array {
        $entity = new NiveauEtude();
        $entity->setCode('001');
        $entity->setLibelle('< BAC');
        $this->service->save($entity);

        
        $entity = new NiveauEtude();
        $entity->setCode("002");
        $entity->setLibelle("BAC");
        $this->service->save($entity);
        
        $entity = new NiveauEtude();
        $entity->setCode("003");
        $entity->setLibelle("BAC +2");
        $this->service->save($entity);

        $entity = new NiveauEtude();
        $entity->setCode("004");
        $entity->setLibelle("BAC +3");
        $this->service->save($entity);
        
        $entity = new NiveauEtude();
        $entity->setCode("005");
        $entity->setLibelle("> BAC +3");
        $this->service->save($entity);
        
        if (!$this->noCommit) {
            $this->service->commit();
            $info = ['Database was sync', 'colored'];
        } else {
            $info = ['--dry-run mean database was not sync', 'colored'];
        }
        
        return [
            ['Datas was updated', 'colored'],
            $info
        ];
    }
}

