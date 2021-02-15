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
use IDea\Core\Http\Cors\Cors;
use IDea\Core\Http\Request\Request;
use IDea\Core\Reflection\RouteCollector;
use IDea\Core\Http\Response\Response;
use \AltoRouter;
use \Nadar\PhpComposerReader\ComposerReader;
use \Nadar\PhpComposerReader\AutoloadSection;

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
     * Application source folder name
     * @var string
     */
    public static $appSourceFolder;
    public static $appNameSpace;
    public static $coreNameSpace = 'IDea\\';
    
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
            $autoloadSection = new AutoloadSection(new ComposerReader(__DIR__ . '/../composer.json'), AutoloadSection::TYPE_PSR4);
            foreach ($autoloadSection as $autoload) {
                if ($autoload->namespace !== 'IDea\\') {
                    self::$appSourceFolder = $autoload->source;
                    self::$appNameSpace = $autoload->namespace;
                }
            }
            self::$instance = new Kernel();
        }
        
        Cors::preflight();
        Cors::security();
        
        return self::$instance;
    }
    
    public function handleRequest(): ?Response {
        try {
            return $this->request->handle();
        } catch (\IDea\Core\Http\Request\Exceptions\RouteNotFoundException $e) {
            return $e->fallback();
        }
    }
    
    public function getRequest(): Request {
        return $this->request;
    }
    
    /**
     * Get the application source folder
     * @return string
     */
    public function getAppSourceFolder(): string {
        return $this->appSourceFolder;
    }
}