<?php
namespace IDea\Core\Serializer\Attribute;

final class AttributeCollection extends AbstractAttribute {

    /**
     * AttributeInterface array
     * @var AttributeInterface[]
     */
    private $attributes = [];
    
    public function getValue($value) {
        $row = [];
        
        $items = $value[$this->getName()];
        
        if (count($items)) {
            if (@is_array($items[0])) {
                foreach ($items as $item) {
                    foreach($this->attributes as $attribute) {
                        array_push($row, $attribute->getValue($item));
                    }
                }
            } else {
               foreach($this->attributes as $attribute) {
                    array_push($row, $attribute->getValue($items));
                }
            }
            
            return implode(';',$row);
        }
        
        return '';
    }
    
    public function add(AttributeInterface $attribute): AttributeInterface {
        $this->attributes[] = $attribute;
        
        return $this;
    }
    
    
}

