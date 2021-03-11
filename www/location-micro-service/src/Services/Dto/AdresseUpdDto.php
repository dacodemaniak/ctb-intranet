<?php
namespace Ctb\Services\Dto;

use IDea\Core\Serializer\Transform\TransformInterface;
use Ctb\Entities\Adresse;

class AdresseUpdDto implements TransformInterface {

    /**
     * Doctrine entity Manager
     * @var \Doctrine\ORM\EntityManager
     */
    private $entityManager;
    
    /**
     * Adresse entity updated
     * @var Adresse
     */
    private $adresse;
    
    public function __construct() {
        $this->entityManager = \IDea\Core\ORM\EntityManager::getEntityManager()->getManager();
    }
    
    public function getAdresse(): Adresse {
        return $this->adresse;
    }
    
    public function transform($dataset): ?array {
        $this->contact = $this->entityManager->getRepository(Adresse::class)->find($dataset["id"]);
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
                $this->adresse->$setter($value);
            }

        }
        return null;
    }
}

