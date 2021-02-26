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
}

