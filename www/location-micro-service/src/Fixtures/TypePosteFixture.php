<?php
namespace Ctb\Fixtures;

use IDea\Core\ORM\Fixture\DataFixture;
use Ctb\Services\TypePosteService;
use Ctb\Entities\TypePoste;

final class TypePosteFixture extends DataFixture {
    
    /**
     * Location service to handle database
     * @var \Ctb\Services\ModeBenevolatService
     */
    private $service;
    
    public function __construct(){
        $this->service = new TypePosteService();
    }
    
    public function loadData(): array {
        $entity = new TypePoste();
        $entity
            ->setCode("001")
            ->setLibelle("Visites, Accompagnement");
        $this->service->save($entity);
        
        $entity = new TypePoste();
        $entity
            ->setCode("002")
            ->setLibelle("Accueil, Permanences");
        $this->service->save($entity);
        
        $entity = new TypePoste();
        $entity
            ->setCode("003")
            ->setLibelle("Administration, Comptabilité");
        $this->service->save($entity);

        $entity = new TypePoste();
        $entity
            ->setCode("004")
            ->setLibelle("Animation");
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

