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
use IDea\Core\Router\Router;
use IDea\Core\Router\Route;

final class RouteCollector {
    
    /**
     * Instance of AltoRouter
     * @var \IDea\Core\Router\Router
     */
    private $router;
    
    public function __construct() {
        $this->router = new Router();
        
        $this->process();
    }
    
    /**
     * Return the Router hydrated from Controller annotations
     * @return Router
     */
    public function getRouter(): Router {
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
                    try {
                        $route = new Route();
                        $route
                            ->method($annotation->method)
                            ->route($annotation->path)
                            ->controllerClass($controller['class'])
                            ->targetedMethod($method)
                            ->name($annotation->name);
                        $this->router->add($route);
                    } catch(\Exception $e) {
                        echo $e->getMessage() . "\n";
                    }
                }
            }
        }
    }
}

