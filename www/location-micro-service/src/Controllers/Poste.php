<?php
namespace Ctb\Controllers;

use IDea\Core\Controller\Controller;
use IDea\Core\Http\Request\Request;
use IDea\Core\Http\Response\Response;
use IDea\Core\Http\Response\JsonResponse;
use IDea\Core\Annotations\AltoRoute;
use IDea\Core\Annotations\Body;

use Ctb\Services\Dto\PosteAddDto;
use Ctb\Services\Dto\PosteUpdDto;
use Ctb\Services\PosteService;
use Ctb\Services\Reducers\PosteReducer;
use Ctb\Services\Dto\PosteDto;
use IDea\Kernel;
use IDea\Core\ORM\EntityManager;
use Ctb\Entities\Orientation;
use Ctb\Entities\Poste as Entity;

final class Poste extends Controller
{
    /**
     * Service for Poste entity management
     * @var \Ctb\Services\PosteService
     */
    private $service;

    public function __construct(PosteService $service) {
        
    }
    
    /**
     *
     * @AltoRoute(
     *  method="GET",
     *  path="/poste/[i:id]",
     *  name="poste_association_list"
     * )
     */
    public function associationPostes(int $id): Response {
        return new JsonResponse(
            $this->service->byAssociation($id)
        );
    }
    
    /**
     *
     * @AltoRoute(
     *  method="GET",
     *  path="/poste",
     *  name="all_poste"
     * )
     */
    public function postes(): Response {
        $postes = array_filter($this->service->all(), [new PosteReducer(), 'isActive']);
        
        // Add isDeletable for each fetched poste
        $entityManager = EntityManager::getEntityManager();
        $orientationRepository = $entityManager->getRepository(Orientation::class);
        
        $allPostes = [];
        foreach ($postes as $poste) {
            $isDeletable = true;
            if ($orientationRepository->hasDependency($poste['id'])) {
                $isDeletable = false;
            }
            $poste['isDeletable'] = $isDeletable;
            $allPostes[] = $poste;
            
        }
        
        return new JsonResponse(
            $allPostes
        );    
    }
    
    /**
     *
     * @AltoRoute(
     *  path="/poste/single/[i:id]",
     *  name="one_poste"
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
     *  path="/poste/view/[i:id]",
     *  name="view_poste"
     * )
     *
     **/
    public function view(int $id): Response {
        $poste = $this->service->asEntity($id);
        
        $dto = new PosteDto();
        $dto->addExceptClass(Entity::class);
        
        return new JsonResponse(
            $dto->process($poste)
         );
    }
    
    /**
     *
     * @AltoRoute(
     *  method="POST",
     *  path="/poste",
     *  name="poste_add"
     * )
     *
     * @Body(
     *  dto=\Ctb\Services\Dto\PosteAddDto::class
     * )
     *
     * Call save service method
     * @return Response
     */
    public function save(PosteAddDto $dto, Request $request): Response {
        return new JsonResponse(
            $this->service->save($dto),
            200
        );
    }
    
    /**
     *
     * @AltoRoute(
     *  method="PUT",
     *  path="/poste",
     *  name="poste_upd"
     * )
     *
     * @Body(
     *  dto=\Ctb\Services\Dto\PosteUpdDto::class
     * )
     *
     * Call save service method
     * @return Response
     */
    public function update(PosteUpdDto $dto, Request $request): Response {
        return new JsonResponse(
            $this->service->update($dto),
            200
        );
    }
    
    /**
     *
     * @AltoRoute(
     *  method="DELETE",
     *  path="/poste/[i:id]",
     *  name="poste_delete"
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
}

