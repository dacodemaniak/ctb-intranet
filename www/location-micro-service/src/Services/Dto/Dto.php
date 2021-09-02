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
    
    public function process($dataset, $excludeClass = null): array {
        $dto = [];
        $datas = [];
        
        if (is_countable($dataset)) {
            // Loop over keys / value of the array
            foreach ($dataset as $value) {
                $className = $this->toRealEntity($value); // Get the class of the current data object
                
                if ($this->inExceptedClasses($className)) continue;
                // Push class in exceptedClass
                $this->addExceptClass($className);
                
                $dto[] = $this->classProcess($className, $value);
                
                // Pop current class from excepted classes
                $this->removeFromExceptedClasses($className);
            }
        } else {
            $parsedClass = array_filter(
                explode("\\",get_class($dataset)),
                function($item) {
                    if ($item === 'DoctrineProxies' || $item === '__CG__') {
                        return false;
                    }
                    return true;
                }
                );
            $className = implode("\\", $parsedClass);
            $dto[] = $this->classProcess($className, $dataset);
        }
        
        return $dto;
    }
    
    /**
     * @deprecated Use process instead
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
                                    $datas[$property] = self::rawTransform($data->$getter(), get_class($data->$getter()));
                                } else {
                                    $datas[$property] = self::rawTransform($data->$getter()->getValues(), get_class($data->$getter()));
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
            echo 'Processing an entity : ' . $class . ' against : ' . $entity . "\n";
            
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
                                        $currentClass = $this->toRealEntity($dataset->$getter());
                                        echo 'Process an entity : ' . $currentClass . "\n";
                                        
                                        if ($this->inExceptedClasses($currentClass)) continue;
                                        
                                        echo 'Compare ' . $currentClass . ' to ' . $entity . "\n";
                                        
                                        if ($currentClass === $entity) continue;
                                        
                                        $datas[$property] = self::rawTransform($dataset->$getter(), $currentClass);
                                    } else {
                                        $currentClass = $this->toRealEntity($dataset->$getter());
                                        
                                        echo 'Process a collection : ' . $currentClass . ' against ' . $entity . "\n";
                                        
                                        if ($this->inExceptedClasses($currentClass)) continue;
                                        
                                        $datas[$property] = self::rawTransform($dataset->$getter()->getValues(), $entity);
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
    
    private function classProcess(string $className, $dataset): array {
        $reader = new ApiReader($className);
        $annotations = $reader->read()->getPropertyAnnotations();
        
        $datas = [];
        
        foreach ($annotations as $property => $annotation) {
            if ($annotation !== null) {
                $getter = 'get' . $property;
                // Maybe method is same as property (i.e isSomething)
                if (!method_exists($dataset, $getter)) {
                    $getter = $property;
                }
            }
            
            if (is_object($dataset->$getter())) {
                $objectClassName = get_class($dataset->$getter());
                
                $currentClass = $this->toRealEntity($dataset->$getter());
                
                if ($this->isAnEntity($objectClassName)) {
                    
                    if (!$this->isAPersistentCollection($objectClassName)) {
                        
                        
                        
                        if ($this->inExceptedClasses($currentClass)) continue;
                        

                        $datas[$property] = self::process($dataset->$getter());
                    } else {
                         
                        
                        if ($this->inExceptedClasses($currentClass)) continue;
                        
                        
                        $datas[$property] = self::process($dataset->$getter()->getValues());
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
        return $datas;
    }
    
    private function removeFromExceptedClasses(string $className) {
        $firstClass = $this->exceptClasses[0];
        $output = [];
        foreach ($this->exceptClasses as $exceptedClass) {
            if ($exceptedClass !== $className) {
                $output[] = $exceptedClass;
            }
        }
        $output[] = $firstClass;
        $this->exceptClasses = array_reverse($output);
    }
}

