<?php
namespace IDea;

/**
 * @name Kernel
 * @author IDea Factory (jean-luc.a@ideafactory.fr) - June 2020
 * @version 1.0.0
 * @namespace IDea
 * @abstract Application loader
 */

use Doctrine\Common\Annotations\AnnotationRegistry;
use IDea\Core\Annotations\Api;
use IDea\Core\Annotations\AltoRoute;
use IDea\Core\Annotations\Body;
use IDea\Core\Config\Environment;
use IDea\Core\Http\Request\Request;
use IDea\Core\Reflection\RouteCollector;
use IDea\Core\Http\Response\Response;
use AltoRouter;

final class Kernel
{
    /**
     * Instance of Kernel
     * @var Kernel
     */
    private static $instance;
    
    /**
     * Http Request Object
     * @var \IDea\Core\Http\Request\Request
     */
    private $request;
    
    /**
     * Instance of the Router that handle routes
     * @var \AltoRouter
     */
    private $router;
    
    /**
     * Initiate the Kernel class
     */
    private function __construct() {
        new Environment(); // Load environment variables

        // Add Custom Annotations to the main Registry
        AnnotationRegistry::loadAnnotationClass(Api::class);
        AnnotationRegistry::loadAnnotationClass(AltoRoute::class);
        AnnotationRegistry::loadAnnotationClass(Body::class);
        
        // Load routes from Controllers
        $collector = new RouteCollector();
        
        $this->request = Request::create($collector->getRouter()); // Process Client HttpRequest
        

    }
    
    /**
     * Return an instance of Kernel
     * @return Kernel
     */
    public static function create(): Kernel {
        if (!self::$instance) {
            self::$instance = new Kernel();
        }
        return self::$instance;
    }
    
    public function handleRequest(): ?Response {
        return $this->request->handle();
    }
    
    public function getRequest(): Request {
        return $this->request;
    }
}