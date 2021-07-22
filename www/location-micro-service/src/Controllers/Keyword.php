<?php
namespace Ctb\Controllers;

/**
 * @name Keyword
 * @author IDea Factory (jean-luc.a@ideafactory.fr) - June 2020
 * @version 1.0.0
 * @category Controller
 * @abstract Handle routes for Keyword management
 */

use IDea\Core\Controller\Controller;
use IDea\Core\Http\Response\Response;
use IDea\Core\Http\Response\JsonResponse;
use IDea\Core\Http\Request\Request;
use IDea\Core\ORM\EntityManager;
use IDea\Core\Annotations\AltoRoute;
use IDea\Core\Annotations\Body;

use Ctb\Services\KeywordService;
use Ctb\Services\Reducers\ParamReducer;
use Ctb\Controllers\Helpers\ParamController;
use Ctb\Entities\Association;
use Ctb\Services\Dto\ParamSaveDto;
use Ctb\Entities\MotsCles as Entity;
use Ctb\Entities\MotsCles;

class Keyword extends ParamController {
    
    
    /**
     * Controller constructor
     *  Inject parameter in keywordService attribute
     * @param \Ctb\Services\KeywordService $keywordService
     */
    public function __construct(\Ctb\Services\KeywordService $service) {
        parent::__construct();
        
        $this->dto
            ->setParamClass(\Ctb\Entities\MotsCles::class)
            ->addEntityClass(Association::class, 'motsCles');
    }
    
    /**
     * @AltoRoute(
     *  path="/keyword",
     *  name="keyword_all"
     * )
     *
     * Get all the keywords
     * @return Response
     */
    
    public function all(): Response {
        $keywords = array_filter($this->service->all(), [new ParamReducer(), 'isActive']);
        
        return count($keywords) > 0 ? 
        new JsonResponse($this->dto->transform($keywords)) :
            new JsonResponse(
                ['message' => 'Pas encore de mots-clés définis'],
                404
            );
    }
    
    /**
     * @AltoRoute(
     *  path="/keyword/[a:code]",
     *  name="keyword_bycode"
     * )
     * @return Response
     */
    public function byCode(string $code): Response {
        return parent::byCode($code);
    }
    
    /**
     * @AltoRoute(
     *  path="/keyword/partial/[aa:partial]",
     *  name="partial_keyword"
     * )
     *
     * Get 20 last keyword containing with partial content
     * @return Response
     */
    public function contains(string $partial): Response {
        
        $results = $this->keywordService->contains($partial);
        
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
     *  path="/keyword",
     *  name="keyword_add",
     *  method="POST"
     * )
     *
     * @Body(
     *  dto=\Ctb\Services\Dto\ParamSaveDto::class
     * )
     *
     * @return Response
     */
    public function add(ParamSaveDto $dto): Response {
        $entity = new Entity();
        return parent::addParam($dto, $entity);
    }
    
    
    /**
     * @AltoRoute(
     *  path="/keyword",
     *  name="keyword_update",
     *  method="PUT"
     * )
     *
     * @Body(
     *  dto=\Ctb\Services\Dto\ParamSaveDto::class
     * )
     *
     * @return Response
     */
    public function update(ParamSaveDto $dto): Response {
        
        $entity = $this->service->one($dto->paramContent()['id']);
        
        return parent::updateParam($dto, $entity);
        
    }
    
    /**
     * @AltoRoute(
     *  path="/keyword/[i:id]",
     *  name="toggle_keyword",
     *  method="PATCH"
     * )
     * @return Response
     */
    public function toggleStatus(int $id): Response {
        return parent::toggleActiveStatus($id);
    }
    
    /**
     * @AltoRoute(
     *  path="/keyword/associations/[aa:partial]",
     *  name="keyword_associations"
     * )
     *
     * Returns association ids list from partial keyword
     * @return Response
     */
    public function associations(string $partial): Response {
        $results = $this->keywordService->contains($partial);
        
        echo 'Results count : ' . count($results) . ' for ' . $partial . "\n";
        if (count($results)) {
            return new JsonResponse(
                $results
            );
        }
        
        return new JsonResponse(
            ['message' => 'Aucune association ne correspond à ce mot-clé'],
            404
        );
    }
    
    /**
     * @AltoRoute(
     *  path="/affected/association/motscles",
     *  name="affected_mots_cles"
     * )
     * @return Response
     */
    public function affected(): Response {
        
        $results = $this->service->all();
        
        $motscles = [];
        
        $repository = EntityManager::getEntityManager()->getRepository(Entity::class);
        $associationRepository = EntityManager::getEntityManager()->getRepository(Association::class);
        foreach ($results as $motcle) {
            $keyword = $repository->find($motcle['id']);
            if (count($keyword->getAssociations())) {
                foreach($keyword->getAssociations() as $association) {
                    $motscles = $this->_populate($motscles, $keyword);
                }
            }
        }
        
        if (count($motscles)) {
            return new JsonResponse(
                $this->dto->transform($motscles)
            );
        }
        
        return new JsonResponse(
            ['message' => 'No match found'],
            404
        );
        
    }
    
    private function _populate(array $params, MotsCles $param): array {
        $found = false;
        foreach ($params as $existingType) {
            if ($param->getId() === $existingType->getId()) {
                $found = true;
            }
        }
        if (!$found) {
            $params[] = [
                'id' => $param->getId(),
                'code' => $param->getCode(),
                'libelle' => $param->getLibelle(),
                'description' => $param->getDescription(),
                'isActive' => $param->getIsActive()
            ];
        }
        
        return $params;
    }
}