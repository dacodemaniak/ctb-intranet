<?php
namespace IDea\Core\Annotations;

/**
 * @Annotation
 * @Target("PROPERTY")
 */
final class Api {
    
    /**
     * 
     * @var array<string>
     */
    public $routes = [];
    
    /**
     * 
     * array<string>
     */
    public $methods=[];
}

