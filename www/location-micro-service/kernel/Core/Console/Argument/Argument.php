<?php
namespace IDea\Core\Console\Argument;

abstract class Argument {
    /**
     * Short argument name (only letter and begining with single '-'
     * @var string
     */
    protected $shortName;
    
    /**
     * Long argument name (only letters and beginning with double '--'
     * @var string
     */
    protected $longName;
    
    /**
     * Attribute name that can be used to get or set the value if ever
     * @var string
     */
    protected $propertyName;
    
    /**
     * Determine if the argument may have an associated value
     *  i.e -f any_file_name.ext
     * @var bool
     */
    protected $mayHaveValue = false;
    
    /**
     * Determine if the argument value is required
     *  Fallback to false
     * @var bool
     */
    protected $isValueRequired = false;
    
    /**
     * Value of the argument if ever
     * @var string
     */
    protected $value;
    
    /**
     * Determine if the argument is required on the command line
     *  Fallback to false
     * @var bool
     */
    protected $isRequired = false;
    
    /**
     * Toggle isRequired property to true
     * @return Argument
     */
    public function isRequired(): Argument {
        $this->isRequired = true;
        
        return $this;
    }
    
    /**
     * Returns the mayHaveValue property value
     * @return bool
     */
    public function mayHaveValue(): bool {
        return $this->mayHaveValue;
    }
    
    /**
     * Toggle isValueRequired property to true
     * @return Argument
     */
    public function isValueRequired(): Argument {
        $this->isValueRequired = true;
        
        return $this;
    }
    
    /**
     * Set or Get the value property content
     * @param string $value
     * @return Argument|NULL
     */
    public function value(string $value = null) {
        if ($value === null) {
            return $this->value;
        }
        
        $this->value = $value;
        
        return $this;
    }
    
    /**
     * Set or Get propertyName attribute value
     * @param string $name
     * @return Argument|NULL
     */
    public function propertyName(string $name = null): ?Argument {
        if ($name === null) {
            return $this->propertyName;
        }
        
        $this->propertyName = $name;
        
        return $this;
    }
    
    /**
     * Determine if $arg parameter belongs to this class instance
     * @param string $arg
     * @return bool
     */
    public function have(string $arg): bool {
        return $arg === $this->shortName || $arg === $this->longName;
    }
    
}

