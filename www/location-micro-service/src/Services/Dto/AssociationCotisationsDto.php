<?php
namespace Ctb\Services\Dto;

use IDea\Core\Serializer\Transform\TransformInterface;
use Ctb\Entities\Association;
use Ctb\Entities\MotsCles;
use Ctb\Entities\CotisationAssociation;

final class AssociationCotisationsDto implements TransformInterface {
    
    /**
     * Doctrine entity Manager
     * @var Doctrine\ORM\EntityManager
     */
    private $entityManager;
    
    /**
     * Cotisations datas
     * @var CotisationAssociation[]
     */
    private $cotisations;
    
    public function __construct() {
        $this->entityManager = \IDea\Core\ORM\EntityManager::getEntityManager()->getManager();
    }
    
    /**
     * 
     * {@inheritDoc}
     * @see \IDea\Core\Serializer\Transform\TransformInterface::transform()
     */
    public function transform($dataset, $entity=null): ?array {
        foreach ($dataset as $cotisationAssociationId) {
            $this->cotisations[] = $this->entityManager->getRepository(CotisationAssociation::class)->find($cotisationAssociationId);
        }
        
        return null;
    }
    
    public function getCotisations(): array {
        return $this->cotisations;
    }

}

