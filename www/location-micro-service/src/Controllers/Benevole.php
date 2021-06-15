<?php
namespace Ctb\Controllers;

use Ctb\Services\BenevoleService;
use Ctb\Services\Dto\BenevoleAddDto;
use Ctb\Services\Dto\BenevoleOrientationDto;
use IDea\Core\Controller\Controller;
use IDea\Core\Http\Request\Request;
use IDea\Core\Http\Response\Response;
use IDea\Core\Http\Response\JsonResponse;
use IDea\Core\Annotations\AltoRoute;
use IDea\Core\Annotations\Body;
use Ctb\Services\Dto\BenevoleUpdDto;

final class Benevole extends Controller {
    /**
     * Service for Poste entity management
     * @var \Ctb\Services\BenevoleService
     */
    private $service;
    
    public function __construct(BenevoleService $service){}
    
    /**
     *
     * @AltoRoute(
     *  path="/benevole",
     *  name="all_benevole"
     * )
     *
     **/
    public function all(): Response {
        return new JsonResponse(
            $this->service->all()
        );
    }
    
    /**
     *
     * @AltoRoute(
     *  path="/benevole/[i:id]",
     *  name="one_benevole"
     * )
     *
     **/
    public function one(int $id): Response {
        return new JsonResponse(
            $this->service->one($id)
        );
    }
    
    /**
     *
     * @AltoRoute(
     *  method="POST",
     *  path="/benevole/orientation",
     *  name="benevole_add_orientation"
     * )
     *
     * @Body(
     *  dto=\Ctb\Services\Dto\BenevoleOrientationDto::class
     * )
     *
     * Call save service method
     * @return Response
     */
    public function addOrientation(BenevoleOrientationDto $dto): Response {
        $response = $this->service->addOrientation($dto);
        
        return new JsonResponse(
            $response['message'],
            $response['status']
        );
    }
    
    /**
     *
     * @AltoRoute(
     *  method="POST",
     *  path="/benevole",
     *  name="benevole_add"
     * )
     *
     * @Body(
     *  dto=\Ctb\Services\Dto\BenevoleAddDto::class
     * )
     *
     * Call save service method
     * @return Response
     */
    public function save(BenevoleAddDto $dto, Request $request): Response {
        return new JsonResponse(
            $this->service->save($dto),
            200
        );
    }
    
    /**
     *
     * @AltoRoute(
     *  method="PUT",
     *  path="/benevole",
     *  name="benevole_update"
     * )
     *
     * @Body(
     *  dto=\Ctb\Services\Dto\BenevoleUpdDto::class
     * )
     *
     * Call save service method
     * @return Response
     */
    public function update(BenevoleUpdDto $dto, Request $request): Response {
        return new JsonResponse(
            $this->service->update($dto),
            200
        );
    }
    
    /**
     *
     * @AltoRoute(
     *  method="DELETE",
     *  path="/benevole/[i:id]",
     *  name="benevole_delete"
     * )
     */
    public function remove(int $id): Response {
        $this->service->remove($id);
        
        return new JsonResponse(
            [
                'status' => 'Entity with id : ' . $id . ' was removed'
            ],
            200
        );
    }
    
    /**
     * @AltoRoute(
     *  path="/benevole/[aa:partial]",
     *  name="benevole_by_keyword"
     * )
     *
     * @return Response
     */
    public function byKeywords(string $keyword): Response {
        $results = $this->service->byKeywords($keyword);
        
        if (count($results)) {
            return new JsonResponse(
                $results,
                200
            );
        }
        
        return new JsonResponse(
            ['message' => 'Aucun bénévole ne correspond à votre demande'],
            404
        );
    }
}

