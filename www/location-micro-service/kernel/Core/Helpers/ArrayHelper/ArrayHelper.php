<?php
namespace IDea\Core\Helpers\ArrayHelper;

final class ArrayHelper {
    
    /**
     * Item to search to
     * @var mixed
     */
    private $item;
    
    /**
     * Indice in item if item is an array
     * @var int
     */
    private $indice;
    
    public function __construct() {}
    
    /**
     * Set the item to search for in current element
     * @param mixed $item
     */
    public function setItem($item) {
        $this->item = $item;
    }
    
    /**
     * Sets the indice in array to search to
     * @param int $indice
     */
    public function setIndice(int $indice) {
        $this->indice = $indice;    
    }
    
    /**
     * Filtering element
     * @param mixed $element
     * @return bool
     */
    public function has($element): bool {
        if ($this->indice) {
            return $this->item === $element[$this->indice];
        }
        
        return $this->item === $element;
    }
    
    public function unique(array $source, array $keys): array {
        $unique = [];
        
        foreach ($source as $item) {
            if (count($unique)) {
                $found = false;
                
                $readValues = '';
                foreach ($keys as $key) {
                    $readValues .= $item[$key];
                    
                    foreach ($unique as $compareItem) {
                        $values = '';
                        foreach ($keys as $key) {
                            $values .= $compareItem[$key];
                            if ($values === $readValues) {
                                $found =  true;
                            }
                        }
                    }
                }
                if (!$found) {
                    $unique[] = $item;
                }
            } else {
                $unique[] = $item;
            }
        }
        return $unique;
    }
}

