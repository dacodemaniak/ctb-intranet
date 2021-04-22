<?php
namespace Ctb\Services\Dto;

use IDea\Core\Serializer\Transform\TransformInterface;
use Ctb\Entities\Association;
use Ctb\Entities\MotsCles;

final class AssociationKeywordDto implements TransformInterface {
    
    /**
     * Doctrine entity Manager
     * @var Doctrine\ORM\EntityManager
     */
    private $entityManager;
    
    /**
     * Association datas
     * @var Association
     */
    private $association;
    
    /**
     * Keyword data
     * @var MotsCles
     */
    private $keyword;
    
    public function __construct() {
        $this->entityManager = \IDea\Core\ORM\EntityManager::getEntityManager()->getManager();
    }
    
    /**
     * 
     * {@inheritDoc}
     * @see \IDea\Core\Serializer\Transform\TransformInterface::transform()
     */
    public function transform($dataset, $entity=null): ?array {
        
        $this->association = $this->entityManager->getRepository(Association::class)->find($dataset['associationId']);
        $this->keyword = $this->entityManager->getRepository(MotsCles::class)->find($dataset['keywordId']);
        
        return null;
    }
    
    public function getAssociation(): ?Association {
        return $this->association;
    }
    
    public function getKeyword(): ?MotsCles {
        return $this->keyword;
    }

}

