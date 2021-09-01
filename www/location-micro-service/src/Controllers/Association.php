<?php
namespace Ctb\Controllers;

use IDea\Core\Controller\Controller;
use Ctb\Services\AssociationService;
use IDea\Core\Http\Response\Response;
use IDea\Core\Http\Response\JsonResponse;
use IDea\Core\Http\Request\Request;
use IDea\Core\Annotations\AltoRoute;
use IDea\Core\Annotations\Body;
use Ctb\Services\Dto\AssociationCotisationsDto;
use Doctrine\ORM\Mapping\Id;
use IDea\Core\Http\Response\CsvResponse;
use Ctb\Services\Dto\AssociationDto;
use Ctb\Entities\Association as Entity;

final class Association  extends Controller {
    /**
     * Service for Domaine entity management
     * @var \Ctb\Services\AssociationService
     */
    private $service;
    
    public function __construct(\Ctb\Services\AssociationService $service) {}
    
    /**
     * @AltoRoute(
     *  path="/association/list",
     *  name="association_short_list"
     * )
     *
     * Get the full association list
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
     * @AltoRoute(
     *  path="/association/shortlist",
     *  name="association_list"
     * )
     *
     * Get the association list only with few datas
     * @return Response
     */
    public function list(Request $request): Response {       
        $results = $this->service->list($request->query->get('sortOrder'), $request->query->get('pageIndex'), $request->query->get('pageSize'));
        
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
     * @Body(
     *  dto=\Ctb\Services\Dto\AssociationAddDto::class
     * )
     * 
     * Call save service method
     * @return Response
     */
    public function save(\Ctb\Services\Dto\AssociationAddDto $dto, Request $request): Response {
        return new JsonResponse(
            $this->service->save($dto),
            200
        );
    }
    /**
     *
     * @AltoRoute(
     *  method="PUT",
     *  path="/association/[i:id]",
     *  name="association_update"
     * )
     *
     * @Body(
     *  dto=\Ctb\Services\Dto\AssociationUpdDto::class
     * )
     *
     * Call save service method
     * @return Response
     */
    public function update(int $id, \Ctb\Services\Dto\AssociationUpdDto $dto, Request $request): Response {
        return new JsonResponse(
            $this->service->update($dto),
            200
        );
    }
    
    
    /**
     *
     * @AltoRoute(
     *  method="DELETE",
     *  path="/association/[i:id]",
     *  name="association_delete"
     * )
     *
     * Call save service method
     * @return Response
     */
    public function remove(int $id, Request $request): Response {
        $result = $this->service->remove($id);
        return new JsonResponse(
            ['message' => $result['message']],
            $result['status']
        );
    }
    
    /**
     * @AltoRoute(
     *  method="GET",
     *  path="/association/[i:id]",
     *  name="association_find_byid"
     * )
     * 
     * @param int $id
     * @return Response
     */
    public function byId(int $id): Response {
        if ($id != 0) {
            return new JsonResponse(
                $this->service->byId($id),
                200
            );
        }
        return new JsonResponse(
            ['message' => 'Aucune association'],
            404
        );
    }
    
    /**
     * @AltoRoute(
     *  method="GET",
     *  path="/association/view/[i:id]",
     *  name="association_view_byid"
     * )
     *
     * @param int $id
     * @return Response
     */
    public function view(int $id): Response {
        if ($id != 0) {
            $association = $this->service->entityById($id);
            
            $dto = new AssociationDto();
            $dto->addExceptClass(Entity::class);
            
            $results = $dto->rawTransform($association);
            
            return new JsonResponse(
                $results,
                200
                );
        }
        return new JsonResponse(
            ['message' => 'Aucune association'],
            404
            );
    }
    
    /**
     * @AltoRoute(
     *  path="/association/[aa:partial]",
     *  name="association_by_keyword"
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
            ['message' => 'Aucune association ne correspond à votre demande'],
            404
        );
    }
    
    /**
     * Remove a keyword from the keywords list
     * 
     * @AltoRoute(
     *  method="DELETE",
     *  path="/association",
     *  name="association_remove_keyword"
     * )
     * 
     * @Body(
     *  dto=\Ctb\Services\Dto\AssociationKeywordDto::class
     * )
     * 
     * @param int $id
     * @param int $keywordId
     * @return Response
     */
    public function removeKeyword(\Ctb\Services\Dto\AssociationKeywordDto $dto): Response {
        $result = $this->service->removeKeyword($dto);
        
        return new JsonResponse(
            $result['content'],
            $result['status']
        );
    }
    
    /**
     * @AltoRoute(
     *  method="DELETE",
     *  path="/association/cotisation/[i:id]",
     *  name="association_cotisations_remove"
     * )
     *
     * @param int $id Association Id
     * @param array int CotisationAssociation ids
     * @return Response
     */
    public function removeCotisations(int $associationId, AssociationCotisationsDto $dto): Response {
        $this->service->removeCotisations($associationId, $dto->getCotisations());
        return new JsonResponse(
            "Cotisations were removed",
            200
        );
    }
    
    /**
     * @AltoRoute(
     *  method="POST",
     *  path="/association/download",
     *  name="association_download"
     * )
     * 
     */
    public function download(Request $request): Response {
        $file = $this->service->createFile($request->body->get('associations'));
        return new CsvResponse(
            $file
        );
    }
}

