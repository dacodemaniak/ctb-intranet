<?php
namespace Ctb\Fixtures;

use IDea\Core\ORM\Fixture\DataFixture;

use Ctb\Services\SituationSocialeService;
use Ctb\Entities\SituationSociale;

final class SituationSocialeFixture extends DataFixture {
    
    /**
     * Location service to handle database
     * @var \Ctb\Services\ModeBenevolatService
     */
    private $service;
    
    public function __construct(){
        $this->service = new SituationSocialeService();
    }
    
    public function loadData(): array {
        $entity = new SituationSociale();
        $entity->setCode('001');
        $entity->setLibelle('Actif');
        $this->service->save($entity);

        
        $entity = new SituationSociale();
        $entity->setCode("002");
        $entity->setLibelle("Retraité");
        $this->service->save($entity);
        
        $entity = new SituationSociale();
        $entity->setCode("003");
        $entity->setLibelle("Recherche d'emploi");
        $this->service->save($entity);

        $entity = new SituationSociale();
        $entity->setCode("004");
        $entity->setLibelle("Etudiant");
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

