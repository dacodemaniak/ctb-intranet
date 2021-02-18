<?php
namespace Ctb\Controllers;

/**
 * @name TypePoste
 * @author IDea Factory (jean-luc.a@ideafactory.fr) - Jan. 2021
 * @version 1.0.0
 * @category Controller
 * @abstract Handle routes for TypePoste management
 */

use IDea\Core\Controller\Controller;
use IDea\Core\Http\Response\Response;
use IDea\Core\Http\Response\JsonResponse;
use Ctb\Services\ModeBenevolatService;
use IDea\Core\Http\Request\Request;
use IDea\Core\Annotations\AltoRoute;

class ModeBenevolat extends Controller {
    
    /**
     * Service
     * @var \Ctb\Service\ModeBenevolatService
     */
    private $service;
    
    /**
     * Controller constructor
     *  Inject parameter in sService attribute
     * @param \Ctb\Services\TypePosteService $service
     */
    public function __construct(\Ctb\Services\ModeBenevolatService $service) {}
    
    /**
     * @AltoRoute(
     *  path="/modebenevolat",
     *  name="all_mode_benevolat"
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