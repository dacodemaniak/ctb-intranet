<?php
namespace IDea\Services\Dto;

use IDea\Kernel;
use IDea\Core\Serializer\Transform\TransformInterface;

use IDea\Entities\Association;
use IDea\Entities\Contact;
use IDea\Entities\MotsCles;
use IDea\Entities\Domaine;
use IDea\Repositories\DomaineRepository;
use IDea\Repositories\MotsClesRepository;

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
     * 
     * @var MotsCles[]
     */
    private $keywords;
    
    public function __construct() {
        $this->entityManager = \IDea\Core\ORM\EntityManager::getEntityManager()->getManager();
        
        $this->association = new Association();
        
        $this->mainContact = new Contact();
        $this->associationContact = new Contact();
        
        $this->keywords = [];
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
    
    public function transform($dataset): ?array {
        
        $domaineId = $dataset['association']['domaine']['id'];
        $domaineRepository = $this->entityManager->getRepository(Domaine::class);
        $this->domaine = $domaineRepository->find($domaineId);
        
        $association = $dataset['association'];
        
        foreach ($association as $property => $value) {
            if ($property !== 'domaine') {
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
        
        return null;
    }
}

