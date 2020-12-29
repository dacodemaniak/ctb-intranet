<?php
namespace Ctb\Controllers;

use IDea\Core\Http\Response\Response;
use IDea\Core\Http\Response\JsonResponse;
use IDea\Core\Http\Request\Request;
use IDea\Core\Annotations\AltoRoute;
use IDea\Core\Annotations\Body;
use IDea\Core\Controller\Controller;

use Ctb\Services\ContactService;


final class Contact extends Controller{

    /**
     * Service for Contact entity management
     * @var ContactService
     */
    private $service;
    
    public function __construct(ContactService $service) {}
    
    /**
     * @AltoRoute(
     *  method="GET",
     *  path="/contact/association/[i:id]",
     *  name="contact_by_association_id"
     * )
     *
     * @param int $id
     * @return Response
     */
    public function byAssociationId(int $associationId): Response {
        return new JsonResponse(
            $this->service->byAssociationId($associationId),
            200
        );
    }
}

