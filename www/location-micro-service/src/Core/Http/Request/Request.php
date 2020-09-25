<?php
namespace IDea\Core\Http\Request;

use IDea\Core\Http\Request\HttpQueryString;
use IDea\Core\Http\Request\HttpPost;
use IDea\Core\Http\Request\HttpBody;
use IDea\Core\Http\Response\Response;
use IDea\Core\Factory\ClassFactory;
use AltoRouter;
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
     * Instance of the Router that handle routes
     * @var \AltoRouter
     */
    private $router;
    
    /**
     * Http Request Method
     * @var string
     */
    private $requestMethod;
    
    /**
     * Matching route from AltoRouter if ever
     * @var array | null
     */
    private $matchingRoute;
    
    /**
     * Private constructor to avoid direct instanciation
     */
    private function __construct(\AltoRouter $router) {
       // Gets http request datas
       $this->query = new HttpQueryString;
       $this->post = new HttpPost();
       $this->body = new HttpBody();
       
       $this->requestMethod = $_SERVER["REQUEST_METHOD"];
       
       $this->router = $router;
    }
    
    /**
     * Process Http Client Request instanciation
     * 
     * @return Request
     */
    public static function create(\AltoRouter $router): Request {
        if (self::$request === null) {
            // Make Request class instanciation
            self::$request = new Request($router);
        }
        return self::$request;
    }
    
    public function handle(): ?Response {
        $this->matchingRoute = $this->router->match();
        
        if ($this->matchingRoute) {
            $parseTarget = explode("#", $this->matchingRoute["target"]);
            $controllerName = $parseTarget[0]; // Target found
            $controllerMethod = $parseTarget[1];
            $params = $this->matchingRoute["params"]; // Params to pass to
            $name = $this->matchingRoute["name"];
            
            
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
        
        throw new \Exception('No route were found !');
    }
    
    /**
     * Returns the matching route
     * @return array
     */
    public function getMatchingRoute(): array {
        return $this->matchingRoute;
    }
    
    public function getRequestMethod(): string {
        return $this->requestMethod;
    }
}

