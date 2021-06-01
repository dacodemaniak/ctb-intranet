<?php
namespace Ctb\Services\Dto;

use IDea\Core\Annotations\Readers\ApiReader;
use IDea\Core\Helpers\ArrayHelper\ArrayHelper;
use IDea\Core\ORM\EntityManager as EntityManager;

use Ctb\Services\Dto\Interfaces\Deletable;


final class OrientationDto extends Dto {
    
    
    private $entityManager;
    
    private $transform = [];
    
    public function __construct() {
        parent::__construct();
        $this->entityManager = EntityManager::getEntityManager()->getManager();
    }
    
    
    public function transform($dataset, $entity=null): array {
        
        $results = parent::transform($dataset);
        
        foreach($results as $result) {
            $poste = $result['poste'];
            $this->push($poste, $result);
            
        }
        
        return $this->transform;
    }
    
    private function push(array $poste, array $result) {
        $posteExists = false;
        $index = 0;
        
        foreach($this->transform as $posteStructure) {
            if ($poste['id'] == $posteStructure['id']) {
                $posteExists = true;
                $poste = $posteStructure;
            }
            $index++;
        }
        
        // In all case
        $poste['orientations'][] = [
            'id' => $result['id'],
            'date' => $result['date'],
            'reponseAssociation' => $result['reponseAssociation'],
            'motifRefusAssociation' => $result['motifRefusAssociation'],
            'reponseBenevole' => $result['reponseBenevole'],
            'motifRefusBenevole' => $result['motifRefusBenevole'],
            'benevole' => $result['benevole']
        ];
        
        if ($posteExists) {
            $this->transform[$index] = $poste;
        } else {
            $this->transform[] = $poste;
        }
    }
    
}

