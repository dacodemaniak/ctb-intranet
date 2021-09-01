<?php
namespace Ctb\Services\Dto;

use IDea\Kernel;
use IDea\Core\Serializer\Transform\TransformInterface;
use IDea\Core\Annotations\Readers\ApiReader;
use Doctrine\Persistence\Proxy;
use Doctrine\Common\Util\ClassUtils;

abstract class Dto implements TransformInterface {
    /**
     * Current Request
     * @var \IDea\Core\Http\Request\Request
     */
    protected $request;
    
    /**
     * Classes to except to avoid dead loop
     * @var array
     */
    protected $exceptClasses = [];
    
    public function __construct(){
        $this->request = Kernel::create()->getRequest();
    }
    
    public function addExceptClass($class): self {
        $this->exceptClasses[] = $class;
        
        return $this;
    }
    
    /**
     * Transform a result into a dto according Api annotations
     * @param array $dataset
     * @return array
     */
    public function transform($dataset, $entity=null): array {
        
        $dto = [];
        $datas = [];
        
        if (is_countable($dataset)) {
            foreach ($dataset as $data) {
                $class = $this->toRealEntity($data); // Get the class of the current data object
                $reader = new ApiReader($class);
                $annotations = $reader->read()->getPropertyAnnotations();
                foreach ($annotations as $property => $annotation) {
                    if ($this->request->getMatchingRoute()->check($annotation)) {
                        $getter = 'get' . $property;
                        // Maybe method is same as property (i.e isSomething)
                        if (!method_exists($data, $getter)) {
                            $getter = $property;
                        }
                        if (is_object($data->$getter())) {
                            if ($this->isAnEntity(get_class($data->$getter()))) {
                                if (!$this->isAPersistentCollection(get_class($data->$getter()))) {
                                    $datas[$property] = self::transform($data->$getter());
                                } else {
                                    $datas[$property] = self::transform($data->$getter()->getValues());
                                }
                            } else {
                                $strategyClass = "\\IDea\\Core\Serializer\\Strategies\\" . get_class($data->$getter()) . 'Strategy';
                                $strategy = new $strategyClass();
                                $datas[$property] = $strategy->transform($data->$getter());
                            }
                            
                        } else {
                            // Put value into resultset
                            $datas[$property] = $data->$getter();
                        }
                    }
                }
                $dto[] = $datas;
            }   
        } else {
            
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
                        // Maybe method is same as property (i.e isSomething)
                        if (!method_exists($dataset, $getter)) {
                            $getter = $property;
                        }
                        if (is_object($dataset->$getter())) {
                            if ($this->isAnEntity(get_class($dataset->$getter()))) {
                                if (!$this->isAPersistentCollection(get_class($dataset->$getter()))) {
                                    $datas[$property] = self::transform($dataset->$getter());
                                } else {
                                    $datas[$property] = self::transform($dataset->$getter()->getValues());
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
            $dto = $datas;
        }
        
        return $dto;
    }
    
    
    /**
     * Transform a result into a dto according Api annotations
     * @param array $dataset
     * @return array
     */
    public function rawTransform($dataset, $entity=null): array {
        
        $dto = [];
        $datas = [];
        
        if (is_countable($dataset)) {
            foreach ($dataset as $data) {
                $class = $this->toRealEntity($data); // Get the class of the current data object
                
                if ($this->inExceptedClasses($class)) continue;
                
                $reader = new ApiReader($class);
                $annotations = $reader->read()->getPropertyAnnotations();
                foreach ($annotations as $property => $annotation) {
                        $getter = 'get' . $property;
                        // Maybe method is same as property (i.e isSomething)
                        if (!method_exists($data, $getter)) {
                            $getter = $property;
                        }
                        if (is_object($data->$getter())) {
                            if ($this->isAnEntity(get_class($data->$getter()))) {
                                
                                if ($this->inExceptedClasses(get_class($data->$getter()))) continue;
                                
                                if (!$this->isAPersistentCollection(get_class($data->$getter()))) {
                                    $datas[$property] = self::rawTransform($data->$getter());
                                } else {
                                    $datas[$property] = self::rawTransform($data->$getter()->getValues());
                                }
                            } else {
                                $strategyClass = "\\IDea\\Core\Serializer\\Strategies\\" . get_class($data->$getter()) . 'Strategy';
                                $strategy = new $strategyClass();
                                $datas[$property] = $strategy->transform($data->$getter());
                            }
                            
                        } else {
                            // Put value into resultset
                            $datas[$property] = $data->$getter();
                        }
                }
                $dto[] = $datas;
            }
        } else {
            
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
                            $getter = 'get' . $property;
                            // Maybe method is same as property (i.e isSomething)
                            if (!method_exists($dataset, $getter)) {
                                $getter = $property;
                            }
                            if (is_object($dataset->$getter())) {
                                if ($this->isAnEntity(get_class($dataset->$getter()))) {
                                    if (!$this->isAPersistentCollection(get_class($dataset->$getter()))) {
                                        $datas[$property] = self::rawTransform($dataset->$getter(), get_class($dataset->$getter()));
                                    } else {
                                        $datas[$property] = self::rawTransform($dataset->$getter()->getValues(), $this->toRealEntity($dataset->$getter()));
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
                $dto = $datas;
        }
        
        return $dto;
    }
    
    /**
     * Check if className is an entity
     * @param string $className
     * @return bool
     */
    private function isAnEntity(string $className): bool {
        return 
            strpos($className, 'DoctrineProxies') !== false || 
            strpos($className, 'Entities') !== false ||
            strpos($className, 'PersistentCollection');
    }
    
    /**
     * Check if the class is a PersistentCollection Doctrine class
     * @param string $className
     * @return bool
     */
    private function isAPersistentCollection(string $className): bool {
        return strpos($className, 'PersistentCollection');
    }
    
    private function toRealEntity($entity) {
        $objectClass = get_class($entity);
        if ( strpos($objectClass, 'DoctrineProxies') !== false ) {
            return ClassUtils::getRealClass($objectClass);
        } else {
            if ($entity instanceof \Doctrine\ORM\PersistentCollection ) {
                return $entity->getTypeClass()->name;
            }
        }
        
        return $objectClass;
    }
    
    private function inExceptedClasses($class): bool {
        return in_array($class, $this->exceptClasses);
    }
}

