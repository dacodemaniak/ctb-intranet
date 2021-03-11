<?php
namespace Ctb\Services\Dto;

use IDea\Core\Serializer\Transform\TransformInterface;
use Ctb\Entities\Contact;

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
    
    public function transform($dataset): ?array {
        $this->contact = $this->entityManager->getRepository(Contact::class)->find($dataset["id"]);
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
}

