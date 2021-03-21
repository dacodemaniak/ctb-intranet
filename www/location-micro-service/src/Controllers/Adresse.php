<?php
namespace Ctb\Controllers;

use IDea\Core\Http\Response\Response;
use IDea\Core\Http\Response\JsonResponse;
use IDea\Core\Http\Request\Request;
use IDea\Core\Annotations\AltoRoute;
use IDea\Core\Annotations\Body;
use IDea\Core\Controller\Controller;

use Ctb\Services\AdresseService;


final class Adresse extends Controller{

    /**
     * Service for Adresse entity management
     * @var AdresseService
     */
    private $service;
    
    public function __construct(AdresseService $service) {}
    
    /**
     * @AltoRoute(
     *  path="/cities",
     *  name="all_cities"
     * )
     */
    public function allCities(): Response {
        return new JsonResponse(
            $this->service->allCities()
        );
    }
    /**
     * @AltoRoute(
     *  method="GET",
     *  path="/adresse/association/[i:id]",
     *  name="adresse_by_association_id"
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
     *  path="/adresse/association",
     *  name="adresse_association_add"
     * )
     *
     *
     * @Body(
     *  dto=\Ctb\Services\Dto\AdresseUpdDto::class
     * )
     * 
     * @param $dto Adresse dto
     * @return Response
     */
    public function save(\Ctb\Services\Dto\AdresseUpdDto $dto): Response {
        $response = $this->service->save($dto->getAdresse());
        return new JsonResponse(
            $response["message"],
            $response["status"]
        );
    }
    
    /**
     * @AltoRoute(
     *  method="PUT",
     *  path="/adresse/association",
     *  name="adresse_association_update"
     * )
     *
     *
     * @Body(
     *  dto=\Ctb\Services\Dto\AdresseUpdDto::class
     * )
     *
     * @param $dto Adresse dto
     * @return Response
     */
    public function update(\Ctb\Services\Dto\AdresseUpdDto $dto): Response {
        $response = $this->service->save($dto->getAdresse());
        return new JsonResponse(
            $response["message"],
            $response["status"]
         );
    }
}

