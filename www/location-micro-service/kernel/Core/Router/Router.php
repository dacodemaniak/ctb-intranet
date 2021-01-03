<?php
namespace IDea\Core\Router;

use IDea\Core\Annotations\AltoRoute;

final class Router extends \AltoRouter {
    
    /**
     * Route collection
     * @var Route[]
     */
    private $routeCollection;
    
    public function __construct() {
        parent::__construct();
        
        // Add accented match type
        $this->addMatchTypes([
            'aa' => '[0-9A-Za-zÀ-ÿ]++'
        ]);
    }
    
    /**
     * Add a route object and map to super class
     * @param Route $route
     * @return Router
     */
    public function add(Route $route): Router {
        if (!array_key_exists($route->name(), $this->namedRoutes)) {
            $this->map(
                $route->method(),
                $route->route(),
                $route->controllerClass() . '#' . $route->targetedMethod(),
                $route->name()
            );
            $this->routeCollection[$route->name()] = $route;
            return $this;
        }
        throw new \Exception('Route with ' . $route->name() . ' already mapped');
    }
    
    /**
     * @Override
     * {@inheritDoc}
     * @see AltoRouter::match()
     * @return Route instance instead of array from AltoRoute
     */
    public function match($requestUrl = null, $requestMethod = null) {
        
        $matchingRoute = parent::match($requestUrl, $requestMethod);
        
        if ($matchingRoute) {
            $route = $this->routeCollection[$matchingRoute['name']];
            $route->params($matchingRoute['params']);
            return $route;
        }
        
        return false;
    }
}

