<?php
namespace IDea\Core\Annotations;

/**
 * @Annotation
 * @Target("METHOD")
 */
class AltoRoute implements CoreAnnotation {
    /**
     * Route name
     * @var string
     */
    public $name = 'home';
    
    /**
     * Route path
     * @var string
     */
    public $path = '/';
    
    /**
     * Route Http Method
     * @var string
     */
    public $method = 'GET';
}

