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
     * ReflectionClass object onto class to instanciate
     * @var \RelfectionClass
     */
    private $reflectionClass;
    
    public function __construct(string $className) {
        if ($this->_exists($className)) {
            $this->className = $className;
            
            // Set params found in constructor
            $this->params = [];
            $this->setParams();
        }
    }
    
    public function getInstance() {
        $args = [];
        
        if (count($this->params)) {
            return $this->reflectionClass->newInstanceArgs(array_values($this->params));
        } else {
            return $this->reflectionClass->newInstance();
        }
    }
    
    private function setParams() {
        $this->reflectionClass = new \ReflectionClass($this->className);
        
        $constructor = $this->reflectionClass->getMethod('__construct');
        
        if ($constructor) {
            // Read constructor parameters
            if ($constructor->getNumberOfRequiredParameters()) {
                $params = $constructor->getParameters();
                foreach($params as $param) {
                    
                    $this->params[$param->getName()] = null;
                    
                    if ($param->hasType()) {
                        $factory = new ClassFactory($param->getClass()->getName());
                        $this->params[$param->getName()] = $factory->getInstance();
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
}

