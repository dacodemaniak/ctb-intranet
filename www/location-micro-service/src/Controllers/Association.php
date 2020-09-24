<?php
namespace IDea\Controllers;

use IDea\Core\Controller\Controller;
use IDea\Services\AssociationService;
use IDea\Core\Http\Response\Response;
use IDea\Core\Http\Response\JsonResponse;
use IDea\Core\Http\Request\Request;
use IDea\Core\Annotations\AltoRoute;

final class Association  extends Controller {
    /**
     * Service for Domaine entity management
     * @var IDea\Services\AssociationService
     */
    private $service;
    
    public function __construct(\IDea\Services\AssociationService $service) {}
    
    /**
     * @AltoRoute(
     *  path="/association/list",
     *  name="association_short_list"
     * )
     *
     * Get the association list only with few datas
     * @return Response
     */
    public function shortList(): Response {
        $results = $this->service->shortList();
        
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
     * 
     * @AltoRoute(
     *  method="POST",
     *  path="/association",
     *  name="association_add"
     * )
     * 
     * Call save service method
     * @return Response
     */
    public function save(Request $request): Response {
        return new JsonResponse(
            $this->service->save($request),
            200
        );
    }
}

