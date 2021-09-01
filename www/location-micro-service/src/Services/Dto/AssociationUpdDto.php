<?php
namespace Ctb\Services\Dto;

use IDea\Kernel;
use IDea\Core\Serializer\Transform\TransformInterface;

use Ctb\Entities\Association;
use Ctb\Entities\Contact;
use Ctb\Entities\MotsCles;
use Ctb\Entities\Domaine;
use Ctb\Repositories\DomaineRepository;
use Ctb\Repositories\MotsClesRepository;
use Ctb\Entities\AnneeCotisation;
use Ctb\Entities\CotisationAssociation;
use Ctb\Repositories\AnneeCotisationRepository;

final class AssociationUpdDto implements TransformInterface {
    /**
     * Doctrine entity Manager
     * @var \Doctrine\ORM\EntityManager
     */
    private $entityManager;
    
    /**
     * 
     * @var Association
     */
    private $association;
    
    /**
     * 
     * @var Domaine
     */
    private $domaine;
    
    
    /**
     * 
     * @var MotsCles[]
     */
    private $keywords;
    
    /**
     * 
     * @var CotisationAssociation[]
     */
    private $cotisations;
    
    private $propertyFilters = [
        'id',
        'typesPostes'
    ];
    
    public function __construct() {
        $this->entityManager = \IDea\Core\ORM\EntityManager::getEntityManager()->getManager();
        
        $this->association = new Association();
        
        
        $this->keywords = [];
        
        $this->cotisations = [];
    }
    
    /**
     * 
     * @return Association
     */
    public function getAssociation(): Association {
        return $this->association;
    }
    
    /**
     * 
     * @return Domaine
     */
    public function getDomaine(): Domaine {
        return $this->domaine;
    }
    
    /**
     * 
     * @return array
     */
    public function getKeywords(): array {
        return $this->keywords;
    }
    
    /**
     * 
     * @return array
     */
    public function getCotisations(): array {
        return $this->cotisations;
    }
    
    public function transform($dataset, $entity=null): ?array {
        
        // Retrieve Domain
        $domaineId = $dataset['association']['domaine']['id'];
        $domaineRepository = $this->entityManager->getRepository(Domaine::class);
        $anneeCotisationRepo = $this->entityManager->getRepository(AnneeCotisation::class);
        
        $this->domaine = $domaineRepository->find($domaineId);
        
        // Retrieve Association
        $this->association = $this->entityManager
            ->getRepository(Association::class)
            ->find($dataset['association']['id']);
        
        $association = $this->filterAssociation($dataset['association']);
        
        foreach ($association as $property => $value) {
            if ($property !== 'id') {
                $setter = 'set' . ucfirst($property);
                // Reflect the method
                $method = new \ReflectionMethod($this->association, $setter);
                $parameters = $method->getParameters();
                if ($parameters[0]->getClass() !== null) {
                    if ($parameters[0]->getClass()->getName() === 'DateTimeInterface') {
                        $value = new \DateTime();
                    }
                }
                $this->association->$setter($value);
            }
        }
        
        // Keywords
        $this->association->resetKeywords();
        $keywords = $dataset['keywords'];
        $keywordRepository = $this->entityManager->getRepository(MotsCles::class);
        foreach ($keywords as $keyword) {
            if (array_key_exists('id', $keyword)) {
                $this->keywords[] = $keywordRepository->find($keyword['id']);
            } else {
                $motCle = new MotsCles();
                $motCle->setMotCle($keyword['motCle']);
                $this->keywords[] = $motCle;
            }
        }
        
        // Cotisations
        if (array_key_exists('cotisations', $dataset) && count($dataset['cotisations'])) {
            foreach ($dataset['cotisations'] as $cotisation) {
                if ($cotisation['id'] === 0) {
                    $anneeCotisation = $anneeCotisationRepo->findOneBy(['annee' => $cotisation['annee']]);
                    if (!$anneeCotisation) {
                        $anneeCotisation = new AnneeCotisation();
                        $anneeCotisation->setAnnee($cotisation['annee']);
                    }
                    $cotisationAssociation = new CotisationAssociation();
                    $cotisationAssociation
                    ->setMontant($cotisation['montant'])
                    ->setAnneeCotisation($anneeCotisation)
                    ->setAssociation($this->association);
                    $this->cotisations[] = $cotisationAssociation;
                    $this->association->addCotisation($cotisationAssociation);
                } else {
                    $cotisationAssociation = $this->entityManager
                        ->getRepository(CotisationAssociation::class)
                        ->find($cotisation['id']);
                    $cotisationAssociation->setMontant($cotisation['montant']);
                    $this->cotisations[] = $cotisationAssociation;
                }

            }
        }
        return null;
    }
    
    private function filterAssociation($association): array {
        $filteredAssociation = [];
        $filterKeys = [
            'domaine',
            'mainContact',
            'associationContact',
            'motsCles',
            'cotisations',
            'adresses',
            'contacts',
            'typesPostes',
            'posteIds'
        ];
        foreach ($association as $key => $value) {
            if (!in_array($key, $filterKeys)) {
                $filteredAssociation[$key] = $value;
            }
        }
        
        return $filteredAssociation;
    }
}

