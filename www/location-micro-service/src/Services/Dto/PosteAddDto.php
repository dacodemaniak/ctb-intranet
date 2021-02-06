<?php
namespace Ctb\Services\Dto;

use IDea\Kernel;
use IDea\Core\Serializer\Transform\TransformInterface;
use Ctb\Entities\Association;
use Ctb\Entities\TypePoste;
use Ctb\Entities\TrancheAge;
use Ctb\Entities\TypePublic;
use Ctb\Entities\Poste;

final class PosteAddDto implements TransformInterface
{
    /**
     * Doctrine entity Manager
     * @var Doctrine\ORM\EntityManager
     */
    private $entityManager;
    

    private $dto;
    
    public function __construct()
    {
        $this->entityManager = \IDea\Core\ORM\EntityManager::getEntityManager()->getManager();
        $this->dto = [];
    }

    public function dto(): Poste {
        return $this->dto;    
    }
    
    public function transform($dataset): ?array {
        
        $posteData = $dataset['poste'];
        $poste = new Poste();
        foreach ($posteData as $property => $value) {
            $setter = 'set' . ucfirst($property);
            // Reflect the method
            $method = new \ReflectionMethod($this->association, $setter);
            $parameters = $method->getParameters();
            if ($parameters[0]->getClass() !== null) {
                if ($parameters[0]->getClass()->getName() === 'DateTimeInterface') {
                    $value = new \DateTime();
                }
            }
            $poste->$setter($value);
        }
        
        $poste->setAssociation($this->entityManager->getRepository(Association::class)->find($dataset['association']['id']));
        $poste->setType($this->entityManager->getRepository(TypePoste::class)->find($dataset['typePoste']['id']));
        
        
        forEach($dataset['trancheAge'] as $tranche) {
            $poste->addTranch($this->entityManager->getRepository(TrancheAge::class)->find($tranche['id']));
        }
        
        forEach($dataset['typesPublic'] as $type) {
            $poste->addPublic($this->entityManager->getRepository(TypePublic::class)->find($type['id']));
        }
        

        $this->dto = $poste;
        
    }
}

