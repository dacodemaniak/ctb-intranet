<?php
namespace IDea\Core\Reflection;

class ReflectedClass extends \ReflectionClass {

    public function __construct(string $className) {
        parent::__construct($className);
    }
    
    /**
     * Check if the class is a certain Type
     * @param string $what
     * @return bool
     */
    public function isA(string $what, \ReflectionClass $parent = null): bool {
        
        $parent = $parent === null ? $this : $parent->getParentClass();
        
        if ($parent) {
            if ($parent->getShortName() === $what) {
                return true;
            } else {
                return $this->isA($what, $parent);
            }
        }
        
        return false;
    }
}

