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

        // Load routes from Controllers
        $collector = new RouteCollector();
        
        
        $this->request = Request::create($collector->getRouter()); // Process Client HttpRequest
        

    }
    
    public function handleRequest(): ?Response {
        return $this->request->handle();
    }
}