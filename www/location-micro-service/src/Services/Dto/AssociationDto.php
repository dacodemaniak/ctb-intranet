<?php
namespace IDea\Services\Dto;

use IDea\Kernel;
use IDea\Core\Serializer\Transform\TransformInterface;
use IDea\Core\Annotations\Readers\ApiReader;

final class AssociationDto implements TransformInterface
{
    
    /**
     * Current route name
     * @var string
     */
    private $routeName;
    
    /**
     * Current HTTP request method
     * @var string
     */
    private $requestMethod;
    
    public function __construct(){
        $this->routeName = Kernel::create()->getRequest()->getMatchingRoute()['name'];
        $this->requestMethod = Kernel::create()->getRequest()->getRequestMethod();
    }
    
    /**
     * Transform a result into a dto according Api annotations
     * @param array $dataset
     * @return array
     */
    public function transform($dataset): array {
        $dto = [];
        $datas = [];
        
        if (is_countable($dataset)) {
            foreach ($dataset as $data) {
                $class = get_class($data); // Get the class of the current data object
                $reader = new ApiReader($class);
                $annotations = $reader->read()->getPropertyAnnotations();
                
                foreach ($annotations as $property => $annotation) {
                    if ($annotation !== null && in_array($this->requestMethod, $annotation->methods) && in_array($this->routeName, $annotation->routes)) {
                        $getter = 'get' . $property;
                        if (is_object($data->$getter())) {
                            if ($this->isAnEntity(get_class($data->$getter()))) {
                                $datas[$property] = $this->transform($data->$getter());
                            } else {
                                $strategyClass = "\\IDea\\Core\Serializer\\Strategies\\" . get_class($data->$getter()) . 'Strategy';
                                $strategy = new $strategyClass();
                                $datas[$property] = $strategy->transform($data->$getter());
                            }
                            
                        } else {
                            // Put value into resultset
                            $datas[$property] = $data->$getter();
                        }
                    }
                }
                $dto[] = $datas;
            }   
        } else {
            // Not an array... single entity maybe
            $parsedClass = array_filter(
                explode("\\",get_class($dataset)),
                function($item) {
                    if ($item === 'DoctrineProxies' || $item === '__CG__') {
                        return false;
                    }
                    return true;
                }
            );
            $class = implode("\\", $parsedClass);
            
            $reader = new ApiReader($class);
            $annotations = $reader->read()->getPropertyAnnotations();
            
            foreach ($annotations as $property => $annotation) {
                if ($annotation !== null) {
                    if (in_array($this->requestMethod, $annotation->methods)) {
                        if (in_array($this->routeName, $annotation->routes)) {
                            $getter = 'get' . $property;
                            if (is_object($dataset->$getter())) {
                                if ($this->isAnEntity(get_class($dataset->$getter()))) {
                                    $datas[$property] = $this->transform($dataset->$getter());
                                } else {
                                    $strategyClass = "\\IDea\\Core\Serializer\\Strategies\\" . get_class($dataset->$getter()) . 'Strategy';
                                    $strategy = new $strategyClass();
                                    $datas[$property] = $strategy->transform($dataset->$getter());
                                }
                                
                            } else {
                                // Put value into resultset
                                $datas[$property] = $dataset->$getter();
                            }
                        }
                    }
                }
            }
            $dto = $datas;
        }
        
        return $dto;
    }
    
    /**
     * Check if className is an entity
     * @param string $className
     * @return bool
     */
    private function isAnEntity(string $className): bool {
        return strpos($className, 'DoctrineProxies') !== false || strpos($className, 'Entities') !== false;
    }
}

