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
     */
    private $locationService;
    
    /**
     * Controller constructor
     *  Inject parameter in locationService attribute
     * @param \IDea\Services\LocationService $locationService
     */
    public function __construct(\IDea\Services\LocationService $locationService) {}
    
    /**
     * @AltoRoute(
     *  path="/location/name/[a:partial]",
     *  name="partial_name_location"
     * )
     *
     * Get 20 last location beginning with partial content
     * @return Response
     */
    public function fromName(string $partial): Response {
        $results = $this->locationService->all($partial);
        
        if ($results) {
            return new JsonResponse(
                $results
            );
        }
        
        return new JsonResponse(
            ['message' => 'No match found'],
            404
        );
    }
    
    /**
     * @AltoRoute(
     *  path="/location/zipcode/[a:zipCode]",
     *  name="zipcode_location"
     * )
     *
     * Get locations for the given zipCode
     * @return Response
     */
    public function fromZipCode(string $zipCode): Response {
        $results = $this->locationService->zipCode($zipCode);
        
        if ($results) {
            return new JsonResponse(
                $results
            );
        }
        
        return new JsonResponse(
            ['message' => 'No match found'],
            404
         );
    }

    /**
     * @AltoRoute(
     *  path="/location/[a:partial]",
     *  name="partial_location"
     * )
     *
     * Get locations for the given zipCode
     * @return Response
     */
    public function nameOrZipLocation(string $partial): Response {
        if (is_numeric($partial)) {
            $results = $this->locationService->zipCode($partial);
        } else {
            $results = $this->locationService->all($partial);
        }
        
        if ($results) {
            return new JsonResponse(
                $results
            );
        }
        
        return new JsonResponse(
            ['message' => 'No match found'],
            404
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