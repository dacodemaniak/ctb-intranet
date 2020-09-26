<?php
namespace IDea\Core\Annotations\Readers;

use IDea\Core\Annotations\Readers\Reader;
use IDea\Core\Annotations\Readers\MethodReader;
use IDea\Core\Annotations\AltoRoute;

final class AltoRouteReader extends Reader implements MethodReader {
    
    public function __construct(string $entityClass) {
        parent::__construct($entityClass);
    }
    
    /**
     * Get all Api annotations from entity class
     * @return Reader
     */
    public function read(): Reader {
        // Read all entity properties
        foreach ($this->reflectedClass->getMethods() as $method) {
            if (($annotation = $this->reader->getMethodAnnotation($method, AltoRoute::class)) !== false) {
                $this->methodAnnotations[$method->getName()] = $annotation; 
            }
        }
        return $this;
    }
}

