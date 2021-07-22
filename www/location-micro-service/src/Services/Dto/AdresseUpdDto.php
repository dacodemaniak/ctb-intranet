<?php
namespace Ctb\Services\Dto;

use IDea\Core\Serializer\Transform\TransformInterface;
use Ctb\Entities\Adresse;
use Ctb\Entities\Association;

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
    
    public function transform($dataset, $entity=null): ?array {
        
        if ($dataset['id'] !== "" && $dataset['id'] !== null) {
            $this->adresse = $this->entityManager->getRepository(Adresse::class)->find($dataset["id"]);
            
        } else {
            $this->adresse = new Adresse();
            // Load association
            $this->adresse->setAssociation($this->entityManager->getRepository(Association::class)->find($dataset['associationId']));
        }
        
        $dataset = $this->cleanDataset($dataset);
        
        foreach ($dataset as $property => $value) {
            if ($property !== "id") {
                $setter = 'set' . ucfirst($property);
                // Reflect the method
                $method = new \ReflectionMethod($this->adresse, $setter);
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
    
    private function cleanDataset(array $dataset): array {
        $cleanDataset = [];
        foreach ($dataset as $key => $value) {
            if ($key !== 'searchForm' && $key !== 'associationId') {
                $cleanDataset[$key] = $value;
            }
        }
        return $cleanDataset;
    }
}

