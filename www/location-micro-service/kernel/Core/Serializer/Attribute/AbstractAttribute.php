<?php
namespace IDea\Core\Serializer\Attribute;

use IDea\Core\Serializer\Strategies\AttributeValueStrategyInterface;

abstract class AbstractAttribute implements AttributeInterface {
    /**
     * Attribute name, same of entity attribute name
     * @var string
     */
    protected $name;
    
    /**
     * Label for attribute
     * @var string
     */
    protected $label;
    
    /**
     * Typeof attribute
     * @var AttributeValueStrategyInterface
     */
    protected $type;
    
    public function setName(string $name): AttributeInterface {
        
        $this->name = $name;
        
        return $this;
    }
    
    public function getName(): string {
        return $this->name;
    }
    
    public function setLabel(string $label): AttributeInterface {
        $this->label = $label;
        return $this;
    }
    
    public function getLabel(): string {
        return $this->label;
    }
    
    public function setType(AttributeValueStrategyInterface $type): AttributeInterface {
        $this->type = $type;
        
        return $this;
    }
    
    public function getType(): AttributeValueStrategyInterface {
        return $this->type;
    }
}

