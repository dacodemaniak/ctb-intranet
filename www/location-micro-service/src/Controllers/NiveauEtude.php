<?php
namespace Ctb\Controllers;

/**
 * @name NiveauEtude
 * @author IDea Factory (jean-luc.a@ideafactory.fr) - Jan. 2021
 * @version 1.0.0
 * @category Controller
 * @abstract Handle routes for NiveauEtude management
 */

use IDea\Core\Controller\Controller;
use IDea\Core\Http\Response\Response;
use IDea\Core\Http\Response\JsonResponse;
use IDea\Core\Http\Request\Request;
use IDea\Core\Annotations\AltoRoute;

use Ctb\Services\NiveauEtudeService;

class NiveauEtude extends Controller {
    
    /**
     * Service
     * @var \Ctb\Services\NiveauEtudeService
     */
    private $service;
    
    /**
     * Controller constructor
     *  Inject parameter in $service attribute
     * @param \Ctb\Services\NiveauEtudeService $service
     */
    public function __construct(\Ctb\Services\NiveauEtudeService $service) {}
    
    /**
     * @AltoRoute(
     *  path="/niveau",
     *  name="all_niveau"
     * )
     * @return Response
     */
    public function all(): Response {
        
        $results = $this->service->all();
        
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
}