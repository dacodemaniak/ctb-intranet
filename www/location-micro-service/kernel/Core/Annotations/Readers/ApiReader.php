<?php
namespace IDea\Core\Annotations\Readers;

use IDea\Core\Annotations\Readers\Reader;
use IDea\Core\Annotations\Readers\PropertyReader;
use IDea\Core\Annotations\Api;

final class ApiReader extends Reader implements PropertyReader {
    
    public function __construct(string $entityClass) {
        parent::__construct($entityClass);
    }
    
    /**
     * Get all Api annotations from entity class
     * @return Reader
     */
    public function read(): Reader {
        // Read all entity properties
        foreach ($this->reflectedClass->getProperties() as $property) {
            if (($annotation = $this->reader->getPropertyAnnotation($property, Api::class)) !== false) {
                $this->propertyAnnotations[$property->getName()] = $annotation; 
            }
        }
        return $this;
    }
}

