<?php
namespace Ctb\Services\Dto;

use IDea\Kernel;
use IDea\Core\Serializer\Transform\TransformInterface;
use Ctb\Entities\Benevole;
use Ctb\Entities\Prescripteur;
use Ctb\Entities\CategorieProfessionnelle;
use Ctb\Entities\SituationSociale;
use Ctb\Entities\TypePoste;
use Ctb\Entities\ModeBenevolat;
use Ctb\Entities\Poste;
use Ctb\Entities\NiveauEtude;
use Ctb\Entities\Orientation;

final class BenevoleOrientationDto implements TransformInterface {

    /**
     * Doctrine entity Manager
     * @var \Doctrine\ORM\EntityManager
     */
    private $entityManager;
    
    
    private $dto;
    
    
    public function __construct() {
        $this->entityManager = \IDea\Core\ORM\EntityManager::getEntityManager()->getManager();
        $this->dto = [];
    }
    
    public function dto() {
        return $this->dto;
    }
    
    public function transform($dataset, $entity=null): ?array {
        
        $benevole = $this->entityManager->getRepository(Benevole::class)->find($dataset['benevole']);
        $poste = $this->entityManager->getRepository(Poste::class)->find($dataset['poste']);
        
        $orientation = new Orientation();
        $orientation->setBenevole($benevole);
        $orientation->setPoste($poste);
        $orientation->setDate(new \DateTime());
        
        $this->dto['benevole'] = $benevole;
        $this->dto['poste'] = $poste;
        $this->dto['orientation'] = $orientation;
        
        return null;
    }
    
    private function toDateTime(string $date): \DateTimeInterface {
        $tries = [];
        
        $tries[] = \DateTime::createFromFormat("Y-m-d\TH:i:s",$date);
        $tries[] = \DateTime::createFromFormat("Y-m-d\TH:i:s.u",$date);
        $tries[] = \DateTime::createFromFormat("Y-m-d\TH:i:s.uP",$date);
        $tries[] = \DateTime::createFromFormat("Y-m-d\TH:i:sP",$date);
        $tries[] = \DateTime::createFromFormat(DATE_ATOM,$date);
        
        $success = array_values(array_filter($tries));
        if(count($success) > 0) {
            return $success[0];
        }
        return false;
    }
    
    private function _filter(array $datas): array {
        $excludes = [
            'situationSociale',
            'categorieProfessionnelle',
            'niveauEtude',
            'prescripteur',
            'modes',
            'typesPoste',
            'orientations'
        ];
        
        $filteredDatas = [];
        
        foreach ($datas as $key => $value) {
            if (!in_array($key, $excludes)) {
                $filteredDatas[$key] = $value;
            }
        }
        return $filteredDatas;
    }
}

