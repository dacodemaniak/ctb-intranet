<?php
namespace IDea\Core\Router;

final class Route {
    /**
     * Unique route name
     * @var string
     */
    private $name;
    
    /**
     * HTTP method
     * @var string
     */
    private $method;
    
    /**
     * Route to reach method
     * @var string
     */
    private $route;
    
    /**
     * Controller class name targeted
     *  Controller must be a Controller (extends abstract Controller)
     * @var string
     */
    private $controllerClass;
    
    /**
     * Controller method name to use
     * @var string
     */
    private $targetedMethod;
    
    /**
     * Route parameters
     * @var array
     */
    private $params;
    
    /**
     * Decide if entities properties have to be serialized for this route
     * @var boolean
     */
    private $serialize;
    
    /**
     * Collection of guards for this route
     *  Not used at this time
     * @var unknown
     */
    private $guards;
    
    /**
     * Get or set the unique route name
     * @param string $name
     * @return string|\IDea\Core\Router\Route
     */
    public function name(?string $name = null) {
        if ($name === null) {
            return $this->name;
        }
        
        $this->name = $name;
        return $this;
    }
    
    /**
     * Set or Get http method
     * @param string $method
     * @return string|\IDea\Core\Router\Route
     */
    public function method(?string $method = null) {
        if ($method === null) {
            return $this->method;
        }
        $this->method = $method;
        
        return $this;
    }
    
    /**
     * Set or get the route
     * @param string $route
     * @return string|\IDea\Core\Router\Route
     */
    public function route(?string $route = null) {
        if ($route === null) {
            return $this->route;
        }
        $this->route = $route;
        return $this;
    }
    
    /**
     * Set or Get the controller class name
     * @param string $controllerClass
     * @throws \Exception
     * @return string|\IDea\Core\Router\Route
     */
    public function controllerClass(?string $controllerClass = null) {
        if ($controllerClass === null) {
            return $this->controllerClass;
        }
        
        // Check if $controllerName is a Controller
        $reflectedClass = new \ReflectionClass($controllerClass);
        if ($reflectedClass->getParentClass()) {
            if ($reflectedClass->getParentClass()->getShortName() === 'Controller') {
                $this->controllerClass = $controllerClass;
                return $this;
            }
        }
        
        throw new \Exception($className . ' is not a controller');
    }
    
    /**
     * Get or set controller method to invoke
     * @param string $targetedMethod
     * @return string|\IDea\Core\Router\Route
     */
    public function targetedMethod(?string $targetedMethod = null) {
        if ($targetedMethod === null) {
            return $this->targetedMethod;
        }
        
        $this->targetedMethod = $targetedMethod;
        
        return $this;
    }
    
    /**
     * Change serialization status for this route
     * @param bool $isSerialized
     * @return boolean|\IDea\Core\Router\Route
     */
    public function isSerialized(?bool $isSerialized = true) {
        if ($isSerialized === null) {
            return $this->serialize === null ? false : $this->serialize;
        }
        
        $this->serialize = $isSerialized;
        
        return $this;
    }
    
    public function params(?array $params = null) {
        if ($params === null) {
            return $this->params;
        }
        
        if (is_array($params)) {
            $this->params = $params;
            return $this;
        }
        
        throw new \Exception('Params has a wrong type, array expected');
    }
    
    public function check(?\IDea\Core\Annotations\CoreAnnotation $annotation): bool {
        if ($annotation === null) {
            return false;
        }
        
        return
            in_array($this->method, $annotation->methods) &&
            in_array($this->name, $annotation->routes);
    }
}

