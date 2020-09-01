<?php
namespace IDea;

/**
 * @name Kernel
 * @author IDea Factory (jean-luc.a@ideafactory.fr) - June 2020
 * @version 1.0.0
 * @namespace IDea
 * @abstract Application loader
 */

use IDea\Core\Config\Environment;
use IDea\Core\Http\Request\Request;
use IDea\Core\Reflection\RouteCollector;
use IDea\Core\Http\Response\Response;
use IDea\Core\Factory\ClassFactory;
use AltoRouter;

final class Kernel
{
    /**
     * Http Request Object
     * @var IDea\Core\Http\Request\Request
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
    public function __construct() {
        new Environment(); // Load environment variables
        
        $this->request = Request::create(); // Process Client HttpRequest
        
        // Load routes from Controllers
        
        $collector = new RouteCollector();
        $this->router = $collector->getRouter();
    }
    
    public function handleRequest(): ?Response {
        $matchingRequest = $this->router->match();
        
        if ($matchingRequest) {
            $parseTarget = explode("#", $matchingRequest["target"]);
            $controllerName = $parseTarget[0]; // Target found
            $controllerMethod = $parseTarget[1];
            $params = $matchingRequest["params"]; // Params to pass to
            $params["request"] = $this->request;
            $name = $matchingRequest["name"];
            
            
            // Make an instance of the controller
            //$controller = new $controllerName();
            $classFactory = new ClassFactory($controllerName);
            $controller = $classFactory->getInstance();
            
            // Invoke the correct controller method
            return $controller->invoke(
                $controllerMethod,
                array_values($params) // if ever params
            );
            
        } else {
            echo "No routes match the request!";
        }
        
        return null;
        
        // @todo Throw an NoMatchingRouteFound
    }
}