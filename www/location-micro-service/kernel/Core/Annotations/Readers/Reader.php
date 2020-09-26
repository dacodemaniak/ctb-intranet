<?php
namespace IDea\Core\Annotations\Readers;

use Doctrine\Common\Annotations\AnnotationReader;

abstract class Reader {

    /**
     * 
     * @var AnnotationReader
     */
    protected $reader;
    
    /**
     * Full Qualified class name
     * @var string
     */
    private $className;
    
    /**
     * @var array<ReflectionProperty>
     * Property annotations collection
     */
    protected $propertyAnnotations;
    
    /**
     * Method annotations collection
     * @var array<ReflectionMethod>
     */
    protected $methodAnnotations;
    /**
     * Reflected class from full class name
     * @var \ReflectionClass
     */
    protected $reflectedClass;
    
    public function __construct(string $className) {
        $this->className = $className;
        
        $this->setReflexionClass();
        
        $this->reader = new AnnotationReader();
        
        $this->propertyAnnotations = [];
    }
    
    /**
     * Return readed property annotations
     * @return array
     */
    public function getPropertyAnnotations(): array {
        return $this->propertyAnnotations;
    }
    
    /**
     * Return readed method annotations
     * @return array
     */
    public function getMethodAnnotations(): array {
        return $this->methodAnnotations;
    }
    /**
     * Set the reflected class
     */
    private function setReflexionClass() {
        $this->reflectedClass = new \ReflectionClass($this->className);
    }
}

