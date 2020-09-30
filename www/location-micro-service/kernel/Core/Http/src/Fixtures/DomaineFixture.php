<?php
namespace Ctb\Fixtures;

use IDea\Core\ORM\Fixture\DataFixture;
use Ctb\Services\DomaineService;
use Ctb\Entities\Domaine;

final class DomaineFixture extends DataFixture {
    
    /**
     * Location service to handle database
     * @var \Ctb\Services\DomaineService
     */
    private $domaineService;
    
    public function __construct(){
        $this->domaineService = new DomaineService();
    }
    
    public function loadData(): array {
        $domain = new Domaine();
        $domain
        ->setCode("D01")
        ->setDomaine("Troisième Age");
        $this->domaineService->save($domain);
        
        $domain = new Domaine();
        $domain
        ->setCode("D02")
        ->setDomaine("Handicapes");
        $this->domaineService->save($domain);
        
        $domain = new Domaine();
        $domain
        ->setCode("D03")
        ->setDomaine("Quart Monde");
        $this->domaineService->save($domain);
        
        $domain = new Domaine();
        $domain
        ->setCode("D05")
        ->setDomaine("Santé");
        $this->domaineService->save($domain);
        
        $domain = new Domaine();
        $domain
        ->setCode("D06")
        ->setDomaine("Solidarité Internationale");
        $this->domaineService->save($domain);
        
        $domain = new Domaine();
        $domain
        ->setCode("D07")
        ->setDomaine("Vie Associative");
        $this->domaineService->save($domain);
        
        $domain = new Domaine();
        $domain
        ->setCode("D08")
        ->setDomaine("Famille");
        $this->domaineService->save($domain);
        
        $domain = new Domaine();
        $domain
        ->setCode("D09")
        ->setDomaine("Culture");
        $this->domaineService->save($domain);
        
        $domain = new Domaine();
        $domain
        ->setCode("D10")
        ->setDomaine("Insertion");
        $this->domaineService->save($domain);
        
        $domain = new Domaine();
        $domain
        ->setCode("D12")
        ->setDomaine("Social Environnement");
        $this->domaineService->save($domain);
        
        $domain = new Domaine();
        $domain
        ->setCode("D14")
        ->setDomaine("Formation / Enseignement");
        $this->domaineService->save($domain);
        
        $domain = new Domaine();
        $domain
        ->setCode("D15")
        ->setDomaine("Environnement");
        $this->domaineService->save($domain);
        
        $domain = new Domaine();
        $domain
        ->setCode("D16")
        ->setDomaine("Droits de l'Homme / Justice");
        $this->domaineService->save($domain);
        
        $domain = new Domaine();
        $domain
        ->setCode("D18")
        ->setDomaine("Enfance");
        $this->domaineService->save($domain);
        
        $domain = new Domaine();
        $domain
        ->setCode("D19")
        ->setDomaine("Jeunes");
        $this->domaineService->save($domain);
        
        $domain = new Domaine();
        $domain
        ->setCode("D20")
        ->setDomaine("Solidarité");
        $this->domaineService->save($domain);
        
        $domain = new Domaine();
        $domain
        ->setCode("D21")
        ->setDomaine("Logement");
        $this->domaineService->save($domain);
        
        $domain = new Domaine();
        $domain
        ->setCode("D22")
        ->setDomaine("Ecoute / Soutien Moral / Accompagnement");
        $this->domaineService->save($domain);
        
        $domain = new Domaine();
        $domain
        ->setCode("D23")
        ->setDomaine("Défense du Consommateur");
        $this->domaineService->save($domain);
        
        $domain = new Domaine();
        $domain
        ->setCode("D25")
        ->setDomaine("Alcoolisme / Toxicomanie");
        $this->domaineService->save($domain);
        
        $domain = new Domaine();
        $domain
        ->setCode("D27")
        ->setDomaine("Entreprises");
        $this->domaineService->save($domain);
        
        $domain = new Domaine();
        $domain
        ->setCode("D28")
        ->setDomaine("Sports / Loisirs");
        $this->domaineService->save($domain);
        
        $domain = new Domaine();
        $domain
        ->setCode("D29")
        ->setDomaine("Aide à l'emploi / Insertion professionnelle");
        $this->domaineService->save($domain);
        
        $domain = new Domaine();
        $domain
        ->setCode("D30")
        ->setDomaine("Civisme");
        $this->domaineService->save($domain);
        
        $domain = new Domaine();
        $domain
        ->setCode("D31")
        ->setDomaine("Accueil");
        $this->domaineService->save($domain);
        
        if (!$this->noCommit) {
            $this->domaineService->commit();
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

