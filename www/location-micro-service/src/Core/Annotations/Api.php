<?php
namespace IDea\Core\Annotations;

/**
 * @Annotation
 * @Target("PROPERTY")
 */
final class Api implements CoreAnnotation {
    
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

