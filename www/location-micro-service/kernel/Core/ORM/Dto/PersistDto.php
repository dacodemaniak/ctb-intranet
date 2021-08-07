<?php
namespace IDea\Core\ORM\Dto;

use IDea\Core\Serializer\Transform\TransformInterface;
use IDea\Kernel;
use IDea\Core\Reflection\ReflexionMethod;

abstract class PersistDto implements TransformInterface {
    /**
     * Doctrine entity Manager
     * @var \Doctrine\ORM\EntityManager
     */
    protected $entityManager;
    
    
    protected $dto;
    
    private $entities;
    
    private $entity;
    
    public function __construct() {
        $this->entityManager = \IDea\Core\ORM\EntityManager::getEntityManager()->getManager();
        $this->dto = [];
        $this->loadEntities();
    }
    
    public function dto(): array {
        return $this->dto;
    }
    
    public function transform($dataset, $entity=null): ?array {
        foreach ($dataset as $key => $value) {
            if ($this->isAnEntity($key)) {
                $class = Kernel::create()::$appNameSpace . 'Entities\\' . $this->entities[$key];
                self::transform($dataset[$key], $class);
            } else {
                // Retrieve datas to push to entity
                $persistentEntity = $this->getPersistentEntity($dataset, $entity);
                
                foreach ($dataset as $property => $value) {
                    $doSet = true;
                    if ($property !== "id") {
                        $setter = 'set' . ucfirst($property);
                        
                        // Reflect the method
                        //$method = new \ReflectionMethod($persistentEntity, $setter);
                        if (($method = ReflexionMethod::getReflectedMethod($persistentEntity, $setter)) !== false) {
                            // Begin of setter configuration
                            $parameters = $method->getParameters();
                            if ($parameters[0]->getClass() !== null) {
                                
                                if ($parameters[0]->getClass()->getName() === 'DateTimeInterface') {
                                    if ($value === '') {
                                        $value = new \DateTime();
                                    } else {
                                        $value = $this->toDateTime($value);
                                    }
                                    
                                } else {
                                    if ($this->isAnEntity(strtolower($parameters[0]->getClass()->getName()))) {
                                        $class = Kernel::create()::$appNameSpace . 'Entities\\' . $this->entities[$property];
                                        $entityContent = $dataset[$property];
                                        if ($entityContent !== null && array_key_exists('id', $entityContent)) {
                                            if ($entityContent['id'] === 0 || $entityContent['id'] === null) {
                                                $value = null;
                                                $doSet = false;
                                            } else {
                                                // Load entity from it's id
                                                $repo = $this->entityManager->getRepository($class);
                                                $value = $repo->find($entityContent['id']);
                                            }
                                        }
                                        //self::transform($dataset[$property], $class);
                                    }
                                }
                            } // End of parameters check
                        } else {
                            $doSet = false;
                        }
                        if ($doSet) {
                            $persistentEntity->$setter($value);
                        }
                    }
                }
                $this->dto[] = $persistentEntity;
                return null;
            }
        }
        
        return null;
        
    }
    
    private function getPersistentEntity(array $dataset, string $entity) {
        if (array_key_exists('id', $dataset)) {
            if ($dataset['id'] !== null && $dataset['id'] !== 0) {
                $repository = $this->entityManager->getRepository($entity);
                return $repository->find($dataset['id']);
            }
        }
        return new $entity();
    }
    
    
    private function isAnEntity(string $item): bool {
        $entities = array_keys($this->entities);
        
        $itemParts = explode('\\', $item);
        $class = $itemParts[count($itemParts) - 1];
        return in_array($class, $entities);
    }
    
    private function loadEntities() {
        $this->entities = [];
        
        $metadata = $this->entityManager->getMetadataFactory()->getAllMetadata();
        
        foreach ($metadata as $meta) {
            $entityFullClass = $meta->getName();
            $entityParts = explode('\\', $entityFullClass);
            $className = $entityParts[count($entityParts) - 1];
            
            
            $this->entities[strtolower($className)] = $className;
        }
    }
    
    private function toDateTime(?string $date): ?\DateTimeInterface {
        if ($date !== null) {
            $tries = [];
            
            $tries[] = \DateTime::createFromFormat("Y-m-d\TH:i:s",$date);
            $tries[] = \DateTime::createFromFormat("Y-m-d\TH:i:s.u",$date);
            $tries[] = \DateTime::createFromFormat("Y-m-d\TH:i:s.uP",$date);
            $tries[] = \DateTime::createFromFormat("Y-m-d\TH:i:sP",$date);
            $tries[] = \DateTime::createFromFormat(DATE_ATOM,$date);
            
            $success = array_values(array_filter($tries));
            if(count($success) > 0) {
                return $success[0];
            }
        }
        return null;
    }
}

