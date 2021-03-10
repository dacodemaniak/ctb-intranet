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
use Ctb\Entities\Adresse;

final class AssociationAddDto implements TransformInterface {
    /**
     * Doctrine entity Manager
     * @var Doctrine\ORM\EntityManager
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
     * @var Contact
     */
    private $mainContact;
    
    /**
     * 
     * @var Contact
     */
    private $associationContact;
    
    /**
     * @var Adresse
     */
    private $adresseSiege;
    
    /**
     *
 * @var Adresse
     */
    private $autreAdresse;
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
    
    public function __construct() {
        $this->entityManager = \IDea\Core\ORM\EntityManager::getEntityManager()->getManager();
        
        $this->association = new Association();
        
        $this->mainContact = new Contact();
        $this->associationContact = new Contact();
        
        $this->adresseSiege = new Adresse();
        $this->autreAdresse = new Adresse();
    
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
     * @return Contact
     */
    public function getMainContact(): Contact {
        return $this->mainContact;
    }
    
    /**
     * 
     * @return Contact
     */
    public function getAssociationContact(): Contact {
        return $this->associationContact;
    }
    
    /**
     *
     * @return Adresse
     */
    public function getAdresseSiege(): Adresse {
        return $this->adresseSiege;
    }
    
    /**
     *
     * @return Adresse
     */
    public function getAutreAdresse(): Adresse {
        return $this->autreAdresse;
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
    
    public function transform($dataset): ?array {
        
        $domaineId = $dataset['association']['domaine']['id'];
        $domaineRepository = $this->entityManager->getRepository(Domaine::class);
        $this->domaine = $domaineRepository->find($domaineId);
        
        $association = $dataset['association'];
        
        foreach ($association as $property => $value) {
            if ($property !== 'domaine') {
                $setter = 'set' . ucfirst($property);
                if (method_exists($this->association, $setter)) {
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
        }

        
        // Main contact
        $contact = $dataset['mainContact'];
        foreach ($contact as $property => $value) {
            $setter = 'set' . $property;
            $this->mainContact->$setter($value);
        }
        
        // Main contact
        $contact = $dataset['associationContact'];
        foreach ($contact as $property => $value) {
            $setter = 'set' . $property;
            $this->associationContact->$setter($value);
        }
        
        // Adresse siège
        $adresse = $dataset['adresseSiege'];
        foreach ($adresse as $property => $value) {
            $setter = 'set' . $property;
            $this->adresseSiege->$setter($value);
        }
        
        // Autre adresse
        $adresse = $dataset['autreAdresse'];
        foreach ($adresse as $property => $value) {
            $setter = 'set' . $property;
            $this->autreAdresse->$setter($value);
        }
        
        // Keywords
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
            $anneeCotisationRepo = $this->entityManager->getRepository(AnneeCotisation::class);
            
            foreach ($dataset['cotisations'] as $cotisation) {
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
            }
        }
        return null;
    }
}

