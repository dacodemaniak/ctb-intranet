<?php

/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

namespace Ctb\Controllers;

use IDea\Core\Controller\Controller;
use IDea\Core\Http\Response\Response;
use IDea\Core\Http\Response\JsonResponse;
use IDea\Core\Annotations\AltoRoute;
use IDea\Core\Annotations\Body;

use Ctb\Services\OrientationService;
use Ctb\Services\Dto\AttributionUpdDto;

/**
 * Description of Orientation
 *
 * @author jlaubert
 */
class Orientation extends Controller {
    private $service;
    
    public function __construct(OrientationService $service) {}
    
    /**
     *
     * @AltoRoute(
     *  method="GET",
     *  path="/orientation",
     *  name="all_orientation"
     * )
     */
    public function all(): Response {
        return new JsonResponse(
            $this->service->all()
        );
    }
    
    /**
     * @AltoRoute(
     *  method="PUT",
     *  path="/orientation/[i:id]",
     *  name="orientation_upd"
     * )
     *
     * @Body(
     *  dto=\Ctb\Services\Dto\AttributionUpdDto::class
     * )
     * 
     * @return Response
     */
    public function update(int $id, AttributionUpdDto $dto): Response {
        $result = $this->service->save($dto->dto());
        
        return new JsonResponse(
            ['message' => $result['message']],
            $result['status']
        );
    }
    
}
