<?php
namespace Ctb\Services\Dto;

use IDea\Core\Serializer\Transform\TransformInterface;
use Ctb\Entities\Contact;
use Ctb\Entities\Association;

class ContactUpdDto implements TransformInterface {

    /**
     * Doctrine entity Manager
     * @var \Doctrine\ORM\EntityManager
     */
    private $entityManager;
    
    /**
     * Contact entity updated
     * @var Contact
     */
    private $contact;
    
    public function __construct() {
        $this->entityManager = \IDea\Core\ORM\EntityManager::getEntityManager()->getManager();
    }
    
    public function getContact(): Contact {
        return $this->contact;
    }
    
    public function transform($dataset, $entity=null): ?array {
        if ($dataset['id'] !== '') {
            $this->contact = $this->entityManager->getRepository(Contact::class)->find($dataset["id"]);
        } else {
            $this->contact = new Contact();
            $this->contact->setAssociation($this->entityManager->getRepository(Association::class)->find($dataset['associationId']));
        }
        $dataset = $this->cleanDataset($dataset);
        
        foreach ($dataset as $property => $value) {
            if ($property !== "id") {
                $setter = 'set' . ucfirst($property);
                // Reflect the method
                $method = new \ReflectionMethod($this->contact, $setter);
                $parameters = $method->getParameters();
                if ($parameters[0]->getClass() !== null) {
                    if ($parameters[0]->getClass()->getName() === 'DateTimeInterface') {
                        $value = new \DateTime();
                    }
                }
                $this->contact->$setter($value);
            }
        }
        return null;
    }
    
    private function cleanDataset(array $dataset): array {
        $cleanDataset = [];
        foreach ($dataset as $key => $value) {
            if ($key !== 'id' && $key !== 'associationId') {
                $cleanDataset[$key] = $value;
            }
        }
        return $cleanDataset;
    }
}

