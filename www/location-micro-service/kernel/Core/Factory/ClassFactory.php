<?php
namespace IDea\Core\Factory;

/**
 * @name ClassFactory
 * @author IDea Factory - jean-luc.a@ideafactory.fr - Sept. 2020
 * @version 1.0.0
 * @namespace IDea\Core\Factory
 */
class ClassFactory {
    
    /**
     * Full class name to instanciate
     * @var string
     */
    private $className;
    
    /**
     * Params and values to inject in class constructor
     * @var array
     */
    private $params;
    
    /**
     * Array of properties of the reflected class
     * @var array
     */
    private $attributes;
    
    /**
     * Values of attributes
     * @var array
     */
    private $attributeValues;
    
    /**
     * ReflectionClass object onto class to instanciate
     * @var \RelfectionClass
     */
    private $reflectionClass;
    
    public function __construct(string $className) {
        if ($this->_exists($className)) {
            $this->className = $className;
            
            // Set params found in constructor
            $this->params = [];
            $this->attributeValues = [];
            
            $this->setParams();
        }
    }
    
    public function getInstance() {
        $instance = null;
        
        if (count($this->params)) {
            $instance =  $this->reflectionClass->newInstanceArgs(array_values($this->params));
        } else {
            $instance = $this->reflectionClass->newInstance();
        }
        
        if (count($this->attributeValues)) {
            foreach($this->attributeValues as $attribute) {
                if ($attribute->isPrivate() || $attribute->isProtected()) {
                    $attribute->setAccessible(true);
                }
                $attribute->setValue($instance, $this->params[$attribute->getName()]);
            }
        }
        
        return $instance;
    }
    
    private function setParams() {
        $this->reflectionClass = new \ReflectionClass($this->className);
        
        $constructor = $this->reflectionClass->getMethod('__construct');
        
        if ($constructor) {
            // Retrieve class properties
            $this->attributes = $this->reflectionClass->getProperties(\ReflectionProperty::IS_PUBLIC | \ReflectionProperty::IS_PROTECTED | \ReflectionProperty::IS_PRIVATE);
            
            // Read constructor parameters
            if ($constructor->getNumberOfRequiredParameters()) {
                $params = $constructor->getParameters();
                foreach($params as $param) {
                    
                    $this->params[$param->getName()] = null;
                    
                    if ($param->hasType()) {
                        $factory = new ClassFactory($param->getClass()->getName());
                        $instance = $factory->getInstance();
                        $this->params[$param->getName()] = $instance;
                        
                        // Map value to matching property if exists
                        if ($property = $this->contains($param->getName())) {
                            $this->attributeValues[$param->getName()] = $property;
                        }
                    }
                }
            }
            
             
        }
    }
    
    /**
     * Search for existant class, throw an exception if not
     * 
     * @param string $className
     * @throws \Exception
     * @return bool|NULL
     */
    private function _exists(string $className): ?bool {
        
        if (class_exists($className)) {
            return true;
        }
        
        throw new \Exception('Sorry, class ' . $className . ' does not exists');
    }
    
    /**
     * Returns class property if exists or false
     * @param string $paramName
     * @return \ReflectionProperty|NULL
     */
    private function contains(string $paramName): ?\ReflectionProperty {
        foreach($this->attributes as $attribute) {
            if ($attribute->getName() === $paramName) {
                return $attribute;
            }
        }
        return false;
    }
}

