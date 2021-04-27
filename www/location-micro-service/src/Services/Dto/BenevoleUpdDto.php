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
use Ctb\Entities\Accueillant;

final class BenevoleUpdDto implements TransformInterface {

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
        $benevoleData = $this->_filter($dataset['benevole']);
        $benevole = $this->entityManager->getRepository(Benevole::class)->find($benevoleData['id']);
        
        foreach ($benevoleData as $property => $value) {
            if ($property !== 'id') {
                $setter = 'set' . ucfirst($property);
                // Reflect the method
                $method = new \ReflectionMethod($benevole, $setter);
                $parameters = $method->getParameters();
                if ($parameters[0]->getClass() !== null) {
                    if ($parameters[0]->getClass()->getName() === 'DateTimeInterface') {
                        if ($value === '' || $value === null) {
                            $value = new \DateTime();
                        } else {
                            $value = $this->toDateTime($value);
                        }
                    }
                }
                $benevole->$setter($value);
            }

        }
        
        // Sets parent entities
        $benevole->setPrescripteur($this->entityManager->getRepository(Prescripteur::class)->find($dataset['prescripteur']['id']));
        $benevole->setAccueillant($this->entityManager->getRepository(Accueillant::class)->find($dataset['accueillant']['id']));
        $benevole->setCategorieProfessionnelle($this->entityManager->getRepository(CategorieProfessionnelle::class)->find($dataset['categorie']['id']));
        $situationSociale = $this->entityManager->getRepository(SituationSociale::class)->find($dataset['situation']['id']);
        $benevole->setSituationSociale($situationSociale);
        $benevole->setNiveauEtude($this->entityManager->getRepository(NiveauEtude::class)->find($dataset['niveau']['id']));
        
        // Sets associatons entities
        $benevole->resetTypePoste();
        $typesPostes = $dataset['typesPoste'];
        foreach ($typesPostes as $type) {
            $benevole->addTypePoste($this->entityManager->getRepository(TypePoste::class)->find($type['id']));
        }
        
        $benevole->resetModes();
        $modesBenevolat = $dataset['modes'];
        foreach ($modesBenevolat as $mode) {
            $benevole->addMode($this->entityManager->getRepository(ModeBenevolat::class)->find($mode['id']));
        }

        
        // Finally sets the dto
        $this->dto['benevole'] = $benevole;
        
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
            'accueillant',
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

