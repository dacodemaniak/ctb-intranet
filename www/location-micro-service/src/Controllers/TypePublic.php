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
use Ctb\Services\TypePublicService;
use IDea\Core\Http\Request\Request;
use IDea\Core\Annotations\AltoRoute;

class TypePublic extends Controller {
    
    /**
     * Service
     * @var \Ctb\Service\TypePublicService
     */
    private $service;
    
    /**
     * Controller constructor
     *  Inject parameter in sService attribute
     * @param \Ctb\Services\TypePublicService $service
     */
    public function __construct(\Ctb\Services\TypePublicService $service) {}
    
    /**
     * @AltoRoute(
     *  path="/typepublic/list",
     *  name="all_typepublic_age"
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