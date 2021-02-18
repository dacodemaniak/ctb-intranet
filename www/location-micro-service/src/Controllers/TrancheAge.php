<?php
namespace Ctb\Controllers;

/**
 * @name TrancheAge
 * @author IDea Factory (jean-luc.a@ideafactory.fr) - Jan. 2021
 * @version 1.0.0
 * @category Controller
 * @abstract Handle routes for TrancheAge management
 */

use IDea\Core\Controller\Controller;
use IDea\Core\Http\Response\Response;
use IDea\Core\Http\Response\JsonResponse;
use Ctb\Services\TrancheAgeService;
use IDea\Core\Http\Request\Request;
use IDea\Core\Annotations\AltoRoute;

class TrancheAge extends Controller {
    
    /**
     * Service
     * @var \Ctb\Service\TrancheAgeService
     */
    private $service;
    
    /**
     * Controller constructor
     *  Inject parameter in sService attribute
     * @param \Ctb\Services\TypePosteService $service
     */
    public function __construct(\Ctb\Services\TrancheAgeService $service) {}
    
    /**
     * @AltoRoute(
     *  path="/trancheage/list",
     *  name="all_tranche_age"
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