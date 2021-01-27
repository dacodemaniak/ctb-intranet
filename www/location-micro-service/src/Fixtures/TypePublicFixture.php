<?php
namespace Ctb\Fixtures;

use IDea\Core\ORM\Fixture\DataFixture;
use Ctb\Services\TypePublicService;
use Ctb\Entities\TypePublic;

final class TypePublicFixture extends DataFixture {
    
    /**
     * Location service to handle database
     * @var \Ctb\Services\ModeBenevolatService
     */
    private $service;
    
    public function __construct(){
        $this->service = new TypePublicService();
    }
    
    public function loadData(): array {
        $entity = new TypePublic();
        $entity
            ->setCode("001")
            ->setLibelle("Enfants");
        $this->service->save($entity);
        
        $entity = new TypePublic();
        $entity
            ->setCode("002")
            ->setLibelle("Jeunes Etudiants");
        $this->service->save($entity);
        
        $entity = new TypePublic();
        $entity
            ->setCode("003")
            ->setLibelle("Etrangers");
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

