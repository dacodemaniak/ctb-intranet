<?php
namespace Ctb\Services\Dto;

use IDea\Kernel;
use IDea\Core\Serializer\Transform\TransformInterface;
use Ctb\Entities\Association;
use Ctb\Entities\TypePoste;
use Ctb\Entities\TrancheAge;
use Ctb\Entities\TypePublic;
use Ctb\Entities\Poste;
use Ctb\Entities\ModeBenevolat;

final class PosteUpdDto implements TransformInterface
{
    /**
     * Doctrine entity Manager
     * @var \Doctrine\ORM\EntityManager
     */
    private $entityManager;
    

    private $dto;
    
    private $relations = [
        'association',
        'type',
        'typePoste',
        'type',
        'tranchesAge',
        'tranches',
        'typesPublic',
        'publics',
        'modeBenevolat',
        'mode'
        
    ];
    
    public function __construct()
    {
        $this->entityManager = \IDea\Core\ORM\EntityManager::getEntityManager()->getManager();
        $this->dto = [];
    }

    public function dto(): Poste {
        return $this->dto;    
    }
    
    public function transform($dataset, $entity=null): ?array {
        
        $posteData = $dataset['poste'];
        
        $poste = $this->entityManager->getRepository(Poste::class)->find($posteData['id']);
        
        foreach ($posteData as $property => $value) {
            if ($this->notInRelations($property) && $property !== 'id' && $property !== 'isDeletable') {
                $setter = 'set' . ucfirst($property);
                // Reflect the method
                $method = new \ReflectionMethod($poste, $setter);
                $parameters = $method->getParameters();
                if ($parameters[0]->getClass() !== null) {
                    if ($parameters[0]->getClass()->getName() === 'DateTimeInterface') {
                        $value = new \DateTime();
                    }
                }
                $poste->$setter($value);
            }
        }
        
        $poste->setType($this->entityManager->getRepository(TypePoste::class)->find($dataset['typePoste']['id']));
        $poste->setMode($this->entityManager->getRepository(ModeBenevolat::class)->find($dataset['modeBenevolat']['id']));
        
        $poste->resetTranches();
        forEach($dataset['tranchesAge'] as $tranche) {
            $poste->addTranch($this->entityManager->getRepository(TrancheAge::class)->find($tranche['id']));
        }
        
        $poste->resetTypesPublic();
        forEach($dataset['typesPublic'] as $type) {
            $poste->addPublic($this->entityManager->getRepository(TypePublic::class)->find($type['id']));
        }
        

        $this->dto = $poste;
        
        return null;
        
    }
    
    private function notInRelations(string $property): bool {
        return !in_array($property, $this->relations);
    }
}

