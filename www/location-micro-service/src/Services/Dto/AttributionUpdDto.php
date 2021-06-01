<?php
namespace Ctb\Services\Dto;

use IDea\Kernel;
use IDea\Core\Serializer\Transform\TransformInterface;
use Ctb\Entities\Orientation;

final class AttributionUpdDto implements TransformInterface
{
    /**
     * Doctrine entity Manager
     * @var \Doctrine\ORM\EntityManager
     */
    private $entityManager;
    
    
    private $dto;
    
    
    public function __construct()
    {
        $this->entityManager = \IDea\Core\ORM\EntityManager::getEntityManager()->getManager();
        $this->dto = [];
    }
    
    public function dto(): Orientation {
        return $this->dto;
    }
    
    public function transform($dataset, $entity=null): ?array {
        
        $orientation = $this->entityManager->getRepository(Orientation::class)->find($dataset['id']);
        
        $orientation
            ->setReponseAssociation($dataset['reponseAssociation'])
            ->setMotifRefusAssociation($dataset['motifRefusAssociation'])
            ->setReponseBenevole($dataset['reponseBenevole'])
            ->setMotifRefusBenevole($dataset['motifRefusBenevole']);
        
        
        $this->dto = $orientation;
        
        return null;
        
    }
}

