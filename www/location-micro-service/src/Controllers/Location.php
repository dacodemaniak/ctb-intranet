<?php
namespace IDea\Controllers;

/**
 * @name Location
 * @author IDea Factory (jean-luc.a@ideafactory.fr) - June 2020
 * @version 1.0.0
 * @category Controller
 * @abstract Handle routes for Locations
 */

use IDea\Core\Controller\Controller;
use IDea\Core\Http\Response\Response;
use IDea\Core\Http\Response\JsonResponse;
use IDea\Services\LocationService;
use IDea\Core\Http\Request\Request;

class Location extends Controller {
    
    /**
     * Service for Location entity management
     * @var IDea\Service\LocationService
     *
     * @todo Better inject the service in the Constructor method
     */
    private $locationService;
    
    public function __construct() {
        $this->locationService = new LocationService();
    }
    
    /**
     * @AltoRoute(
     *  path="/location/[a:partial]",
     *  name="partial_location"
     * )
     *
     * Get all entries for the Hall of Fame entity
     * @return Response
     */
    public function getAll(string $partial): Response {
        $results = $this->locationService->all($partial);
        
        if ($results) {
            return new JsonResponse(
                $this->locationService->all($partial)
            );
        }
        
        return new JsonResponse(
            ['message' => 'No match found'],
            403
        );
    }
    

    /**
     * Override
     *
     * @param string $method
     * @param array $args
     *
     * @see Controller, CallableInterface
     */
    public function invoke(string $method, array $args): Response {
        return call_user_func_array([$this, $method], $args);
    }
}