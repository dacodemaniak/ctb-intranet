<?php
namespace IDea\Core\Annotations\Readers;

use IDea\Core\Annotations\Readers\Reader;
use IDea\Core\Annotations\Readers\MethodReader;
use IDea\Core\Annotations\Body;

final class BodyReader extends Reader implements MethodReader {

    /**
     * Method to reflect
     * @var string
     */
    private $controllerMethodName;
    
    /**
     * DTO to use if ever
     * @var \IDea\Core\Serializer\Transform\TransformInterface;
     */
    private $dto;
    
    public function __construct(string $controllerClass, string $controllerMethodName) {
        parent::__construct($controllerClass);
        
        $this->controllerMethodName = $controllerMethodName;
        
        $this->dto = null;
    }
    
    public function read(): Reader {
        $method = $this->reflectedClass->getMethod($this->controllerMethodName);
        
        if (($annotation = $this->reader->getMethodAnnotation($method, Body::class))) {
            var_dump($annotation);
            $this->dto = new $annotation->dto;
        }
        
        return $this;
    }
    
    /**
     * Get the DTO to use
     * @return \IDea\Core\Serializer\Transform\TransformInterface|NULL
     */
    public function getDto(): ?\IDea\Core\Serializer\Transform\TransformInterface {
        return $this->dto;
    }
}

