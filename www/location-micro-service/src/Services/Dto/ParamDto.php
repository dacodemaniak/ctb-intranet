<?php
namespace Ctb\Services\Dto;

use IDea\Core\ORM\EntityManager as EntityManager;
use Ctb\Services\Dto\Interfaces\Deletable;

final class ParamDto extends Dto implements Deletable {

    /**
     * Param entity class name
     * @var string
     */
    private $paramEntity;
    
    /**
     * Column name in parent entity
     * @var string
     */
    private $parentColName;
    
    /**
     * Repositories to inspect to
     * @var array
     */
    private $entities = [];
    
    private $entityManager;
    
    public function __construct() {
        parent::__construct();
        $this->entityManager = EntityManager::getEntityManager()->getManager();
    }
    
    public function setParamClass(string $entity): Deletable {
        $this->paramEntity = $entity;
        
        $classParts = explode('\\',$this->paramEntity);
        $onlyClass = array_pop($classParts);
        $onlyClass[0] = strtolower($onlyClass[0]);
        
        $this->parentColName = $onlyClass;
        
        return $this;
    }
    
    public function addEntityClass(string $entity): Deletable {
        if (!in_array($entity, $this->entities)) {
            $this->entities[] = $entity;
        }
        
        return $this;
    }
    
    public function isDeletable($entity): bool {
        $isDeletable = true;
        
        foreach ($this->entities as $parentEntity) {
            if ($this->entityManager->getRepository($parentEntity)->hasDependency($this->parentColName, $entity->getId())) {
                return false;
            }
        }
        
        return $isDeletable;
    }
    
    public function transform($dataset): array {
        $paramSet = [];
        foreach ($dataset as $content) {
            $content['isDeletable'] = $this->isDeletable($this->entityManager->getRepository($this->paramEntity)->find($content['id']));
            $paramSet[] = $content;
        }
        return $paramSet;
    }
}

