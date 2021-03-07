<?php
namespace IDea\Core\Http\Request;


use IDea\Core\Http\Request\HttpQueryString;
use IDea\Core\Http\Request\HttpPost;
use IDea\Core\Http\Request\HttpBody;
use IDea\Core\Http\Response\Response;
use IDea\Core\Factory\ClassFactory;
use IDea\Core\Router\Router;
use IDea\Core\Router\Route;

/**
 * @name Request
 * @author IDea Factory (jean-luc.a@ideafactory.fr) - June 2020
 * @version 1.0.0
 * @namespace IDea\Core\Http\Request
 * @abstract Extract client http request datas
 *
 */
class Request {
    /**
     * Http Request instance
     * @var Request
     */
    private static $request = null;
    
    /**
     * Query string datas
     * @see $_GET
     * 
     * @var HttpQueryString
     */
    public $query;
    
    /**
     * Posted datas
     * @see $_POST
     * 
     * @var HttpPost
     */
    public $post;
    
    /**
     * Request body
     * @var HttpBody
     */
    public $body;
    
    /**
     * Custom headers collection
     * @var HttpCustomHeader
     */
    public $header;
    
    /**
     * Instance of the Router that handle routes
     * @var \IDea\Core\Router\Router
     */
    private $router;
    
    /**
     * Http Request Method
     * @var string
     */
    private $requestMethod;
    
    /**
     * URI called
     * @var string
     */
    private $requestURI;
    
    /**
     * Http Request origin (client requesting)
     * @var string
     */
    private $requestOrigin;
    
    /**
     * Matching route from AltoRouter if ever
     * @var array | null
     */
    private $matchingRoute;
    
    /**
     * Private constructor to avoid direct instanciation
     */
    private function __construct(Router $router) {
       // Gets http request datas
       $this->query = new HttpQueryString;
       $this->post = new HttpPost();
       $this->body = new HttpBody();
       $this->header = new HttpCustomHeader();
       
       $this->requestMethod = array_key_exists('REQUEST_METHOD', $_SERVER) ? $_SERVER["REQUEST_METHOD"] : 'GET';
       
       $this->requestURI = array_key_exists('REQUEST_URI', $_SERVER) ? urldecode($_SERVER["REQUEST_URI"]) : '/';
       
       $this->requestOrigin = array_key_exists('HTTP_ORIGIN', $_SERVER) ? urldecode($_SERVER["HTTP_ORIGIN"]) : '*';
       
       $this->router = $router;
    }
    
    /**
     * Process Http Client Request instanciation
     * 
     * @return Request
     */
    public static function create(Router $router): Request {
        if (self::$request === null) {
            // Make Request class instanciation
            self::$request = new Request($router);
            
            
        }
        return self::$request;
    }
    
    public function handle(): ?Response {
        $this->matchingRoute = $this->router->match($this->requestURI, $this->requestMethod);
        
        if ($this->matchingRoute) {
            
            
            $controllerName = $this->matchingRoute->controllerClass(); // Target found
            $controllerMethod = $this->matchingRoute->targetedMethod();
            $params = $this->matchingRoute->params(); // Params to pass to
            $name = $this->matchingRoute;
            
            
            // Make an instance of the controller
            $classFactory = new ClassFactory($controllerName);
            $controller = $classFactory->getInstance();
            
            // Check for method annotations
            $reader = new \IDea\Core\Annotations\Readers\BodyReader($controllerName, $controllerMethod);
            $dto = $reader->read()->getDto();
            
            if ($dto) {
                $dto->transform($this->body->getBody());
                $params['dto'] = $dto;
            }
            
            // Pass complete Request to controller
            $params["request"] = $this;
            
            // Invoke the correct controller method
            return $controller->invoke(
                $controllerMethod,
                array_values($params) // if ever params
             );
            
        }
        
        throw new Exceptions\RouteNotFoundException('No route were found !');
    }
    
    /**
     * Returns the matching route
     * @return array
     */
    public function getMatchingRoute(): Route {
        return $this->matchingRoute;
    }
    
    public function getRequestMethod(): string {
        return $this->requestMethod;
    }
    
    public function getRequestOrigin(): string {
        return $this->requestOrigin;
    }
    
    public function getRequestURI(): string {
        return $this->requestURI;
    }
}

