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

use Ctb\Services\OrientationService;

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
    
}
