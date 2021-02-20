<?php
namespace Ctb\Services\Dto;

use IDea\Core\ORM\EntityManager as EntityManager;
use Ctb\Services\Dto\Interfaces\Deletable;
use IDea\Core\Annotations\Readers\ApiReader;
use IDea\Kernel;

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
        
        if (is_countable($dataset)) {
            foreach ($dataset as $content) {
                $content['isDeletable'] = $this->isDeletable($this->entityManager->getRepository($this->paramEntity)->find($content['id']));
                $paramSet[] = $content;
            }
        } else {
            $datas = [];
            // Dataset is an Entity object
            // Not an array... single entity maybe
            $parsedClass = array_filter(
                explode("\\",get_class($dataset)),
                function($item) {
                    if ($item === 'DoctrineProxies' || $item === '__CG__') {
                        return false;
                    }
                    return true;
                }
            );
            $class = implode("\\", $parsedClass);
            
            $reader = new ApiReader($class);
            $annotations = $reader->read()->getPropertyAnnotations();
            
            foreach ($annotations as $property => $annotation) {
                if ($annotation !== null) {
                    if ($this->request->getMatchingRoute()->check($annotation)) {
                        $getter = 'get' . $property;
                        if (is_object($dataset->$getter())) {
                            if ($this->isAnEntity(get_class($dataset->$getter()))) {
                                if (!$this->isAPersistentCollection(get_class($dataset->$getter()))) {
                                    $datas[$property] = $this->transform($dataset->$getter());
                                } else {
                                    $datas[$property] = $this->transform($dataset->$getter()->getValues());
                                }
                            } else {
                                $strategyClass = "\\IDea\\Core\Serializer\\Strategies\\" . get_class($dataset->$getter()) . 'Strategy';
                                $strategy = new $strategyClass();
                                $datas[$property] = $strategy->transform($dataset->$getter());
                            }
                            
                        } else {
                            // Put value into resultset
                            $datas[$property] = $dataset->$getter();
                        }
                    }
                }
            }
            $datas['isDeletable'] = $this->isDeletable($dataset);
            $paramSet = $datas;
        }
        return $paramSet;
    }
}

