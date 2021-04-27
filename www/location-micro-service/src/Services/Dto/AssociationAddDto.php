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
     * 
     * @var Contact[]
     */
    private $contacts;

    
    /**
     * @var Adresse[]
     */
    private $adresses;
    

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
    
    public function getContacts(): array {
        return $this->contacts;
    }
    
    public function getAdresses(): array {
        return $this->adresses;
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
        
        // Contacts
        $contacts = $dataset['contacts'];
        if (count($contacts)) {
            $contactRepository = $this->entityManager->getRepository(Contact::class);
            foreach ($contacts as $contact) {
                if (array_key_exists('id', $contact)) {
                    $this->contacts[] = $contactRepository->find($contact['id']);
                } else {
                    $newContact = new Contact();
                    foreach($contact as $property => $value) {
                        $setter = 'set' . ucfirst($property);
                        $newContact->$setter($value);
                    }
                    $this->contacts[] = $newContact;
                }
            }
        }
        
        // Adresses
        $adresses = $dataset['adresses'];
        if (count($adresses)) {
            $adresseRepository = $this->entityManager->getRepository(Adresse::class);
            foreach ($adresses as $adresse) {
                if (array_key_exists('id', $adresse)) {
                    $this->adresses[] = $adresseRepository->find($adresse['id']);
                } else {
                    $newAdresse = new Adresse();
                    foreach($adresse as $property => $value) {
                        $setter = 'set' . ucfirst($property);
                        $newAdresse->$setter($value);
                    }
                    $this->adresses[] = $newAdresse;
                }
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

