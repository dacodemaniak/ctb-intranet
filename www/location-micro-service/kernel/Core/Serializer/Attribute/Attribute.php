<?php
namespace IDea\Core\Serializer\Attribute;

use IDea\Core\Serializer\Strategies\StringAttributeValueStrategy;

final class Attribute extends AbstractAttribute implements AttributeInterface {

    
    public function getValue($data) {
        if ($this->type == null) {
            $this->type = new StringAttributeValueStrategy();
        }
        
        return $this->type->getValue($data[$this->name]);
    }
    
}

