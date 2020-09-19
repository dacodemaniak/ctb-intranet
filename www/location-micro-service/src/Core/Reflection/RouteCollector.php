<?php
namespace IDea\Core\Reflection;

/**
 * @name RouteCollector
 * @author IDea Factory (jean-luc.aubert@ideafactory.fr) - June 2020
 * @version 1.0.0
 * @namespace Memory\Common\Reflection
 * @abstract Gather all controller routes to sets the router
 */
use IDea\Core\Reflection\ControllerIterator;
use IDea\Core\Annotations\AltoRoute as AltoRoute;
use IDea\Core\Annotations\Readers\AltoRouteReader;
use AltoRouter;

final class RouteCollector {
    /**
     * Routes collection to feed AltoRouter class
     * @var array
     */
    private $routes = [];
    
    /**
     * Instance of AltoRouter
     * @var \AltoRouter
     */
    private $router;
    
    public function __construct() {
        $this->router = new \AltoRouter();
        
        $this->process();
    }
    
    /**
     * Return the Router hydrated from Controller annotations
     * @return \AltoRouter
     */
    public function getRouter(): \AltoRouter {
        return $this->router;
    }
    
    private function process(): void {
        $controllers = (new ControllerIterator())->get();
        foreach ($controllers as $controller) {
            $reader = new AltoRouteReader($controller["class"]);
            $reader->read();
            
            // Loop over annotations to set AltoRoutes
            foreach ($reader->getMethodAnnotations() as $method => $annotation) {
                if ($annotation !== null) {
                    $this->router->map(
                        $annotation->method,
                        $annotation->path,
                        $controller['class'] . '#' . $method,
                        $annotation->name
                    );   
                }

            }
        }
    }
}

