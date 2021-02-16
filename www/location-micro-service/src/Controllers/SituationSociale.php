<?php
namespace Ctb\Controllers;

/**
 * @name SituationSociale
 * @author IDea Factory (jean-luc.a@ideafactory.fr) - Jan. 2021
 * @version 1.0.0
 * @category Controller
 * @abstract Handle routes for TrancheAge management
 */

use IDea\Core\Controller\Controller;
use IDea\Core\Http\Response\Response;
use IDea\Core\Http\Response\JsonResponse;
use Ctb\Services\SituationSocialeService;
use IDea\Core\Http\Request\Request;
use IDea\Core\Annotations\AltoRoute;

class SituationSociale extends Controller {
    
    /**
     * Service
     * @var \Ctb\Services\SituationSocialeService
     */
    private $service;
    
    /**
     * Controller constructor
     *  Inject parameter in sService attribute
     * @param \Ctb\Services\SituationSocialeService $service
     */
    public function __construct(\Ctb\Services\SituationSocialeService $service) {}
    
    /**
     * @AltoRoute(
     *  path="/situation",
     *  name="all_situation"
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