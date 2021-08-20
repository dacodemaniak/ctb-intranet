<?php
namespace IDea\Core\Serializer\Attribute;

final class AttributeCollection extends AbstractAttribute {

    /**
     * AttributeInterface array
     * @var AttributeInterface[]
     */
    private $attributes = [];
    
    /**
     * Occurrences of this collection
     * @var integer
     */
    private $occurrences = 0;
    
    public function getValue($value) {
        $row = [];
        
        $items = $value[$this->getName()];
        
        if (count($items)) {
            if (@is_array($items[0])) {
                $index = 0;
                foreach ($items as $item) {
                    foreach($this->attributes as $attribute) {
                        array_push($row, $attribute->getValue($item));
                    }
                    $index++;
                }
                // Check occurrences
                if ($this->occurrences != 0 && ($index < $this->occurrences)) {
                    for ($i = 0; $i < ($this->occurrences - $index); $i++) {
                        foreach($this->attributes as $attribute) {
                            array_push($row, '');
                        }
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
    
    public function get(): array {
        return $this->attributes;
    }
    
    public function setOccurrences(int $occurrences): AttributeInterface {
        $this->occurrences = $occurrences;
        
        return $this;
    }
    
    public function getOccurrences(): int {
        return $this->occurrences;
    }
}

