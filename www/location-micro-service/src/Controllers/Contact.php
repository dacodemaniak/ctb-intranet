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
    
    /**
     * @AltoRoute(
     *  method="POST",
     *  path="/contact/association",
     *  name="contact_association_add"
     * )
     *
     *
     * @Body(
     *  dto=\Ctb\Services\Dto\ContactUpdDto::class
     * )
     * 
     * @param $contact Contact Entity from frontend
     * @return Response
     */
    public function save(\Ctb\Services\Dto\ContactUpdDto $dto): Response {
        $response = $this->service->save($dto->getContact());
        return new JsonResponse(
            $response["message"],
            $response["status"]
        );
    }
    
    /**
     * @AltoRoute(
     *  method="PUT",
     *  path="/contact/association",
     *  name="contact_association_update"
     * )
     *
     *
     * @Body(
     *  dto=\Ctb\Services\Dto\ContactUpdDto::class
     * )
     *
     * @param $contact Contact Entity from frontend
     * @return Response
     */
    public function update(\Ctb\Services\Dto\ContactUpdDto $dto): Response {
        $response = $this->service->save($dto->getContact());
        return new JsonResponse(
            $response["message"],
            $response["status"]
        );
    }
    
    /**
     * @AltoRoute(
     *  method="DELETE",
     *  path="/contact/association/[i:id]",
     *  name="contact_association_delete"
     * )
     *
     *
     *
     * @param $id int Id of the contact to delete
     * @return Response
     */
    public function remove(int $id): Response {
        $response = $this->service->remove($id);
        
        return new JsonResponse(
            $response["message"],
            $response["status"]
        );
    }
}

