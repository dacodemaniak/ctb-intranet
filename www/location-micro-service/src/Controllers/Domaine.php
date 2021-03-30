<?php
namespace Ctb\Controllers;

/**
 * @name Domaine
 * @author IDea Factory (jean-luc.a@ideafactory.fr) - Sept 2020
 * @version 1.0.0
 * @category Controller
 * @abstract Handle routes for Locations
 */

use IDea\Core\Http\Response\Response;
use IDea\Core\Http\Response\JsonResponse;

use IDea\Core\Http\Request\Request;
use IDea\Core\Annotations\AltoRoute;
use IDea\Core\Annotations\Body;

use Ctb\Services\DomaineService;
use Ctb\Services\Dto\ParamSaveDto;
use Ctb\Controllers\Helpers\ParamController;

use Ctb\Entities\Association;

use Ctb\Entities\Domaine as Entity;
use Ctb\Services\Dto\AssociationDto;

use Ctb\Services\AssociationService;

class Domaine extends ParamController {
    
    /**
     * Controller constructor
     *  Inject parameter in domaineService attribute
     * @param \Ctb\Services\DomaineService $locationService
     */
    public function __construct(\Ctb\Services\DomaineService $service) {
        parent::__construct();
        
        $this->dto
            ->setParamClass(\Ctb\Entities\Domaine::class)
            ->addEntityClass(Association::class);
    }
    
    /**
     * @AltoRoute(
     *  path="/domaine",
     *  name="all_domaine"
     * )
     *
     * Get all of domaines
     * @return Response
     */
    public function all(): Response {
        return parent::all();
    }
    
    /**
     * @AltoRoute(
     *  path="/domaine/affected",
     *  name="affected_domaine"
     * )
     *
     * Get all domaines affected to Associations
     * @return Response
     */
    public function affected(): Response {
       $results = $this->service->all();
       $affected = [];
       
       $associationService = new AssociationService(new AssociationDto());
       foreach ($results as $domaine) {
           if ($associationService->byDomaine($this->service->one($domaine['id']))) {
               if (!in_array($domaine, $affected)) {
                   $affected[] = $domaine;
               }
           }
       }
       if (count($affected)) {
           return new JsonResponse(
               $this->dto->transform($affected)
               );
       }
       
       return new JsonResponse(
           ['message' => 'No match found'],
           404
           );
    }
    /**
     * @AltoRoute(
     *  path="/domaine/[a:code]",
     *  name="domaine_bycode"
     * )
     * @return Response
     */
    public function byCode(string $code): Response {
        return parent::byCode($code);
    }
    
    /**
     * @AltoRoute(
     *  path="/domaine/[i:id]",
     *  name="toggle_domaine",
     *  method="PATCH"
     * )
     * @return Response
     */
    public function toggleStatus(int $id): Response {
        return parent::toggleActiveStatus($id);
    }
    
    /**
     * @AltoRoute(
     *  path="/domaine/name/[a:partial]",
     *  name="partial_name_domain"
     * )
     *
     * Get domains form the partial content provided
     * @return Response
     */
    public function fromName(string $partial): Response {
        $results = $this->service->fromName($partial);
        
        if ($results) {
            return new JsonResponse(
                $this->dto->transform($results)
            );
        }
        
        return new JsonResponse(
            ['message' => 'No match found'],
            404
        );
    }
    
    /**
     * @AltoRoute(
     *  path="/domaine/code/[a:code]",
     *  name="code_domain"
     * )
     *
     * Get domain from the given code
     * @return Response
     */
    public function fromCode(string $code): Response {
        if (strlen($code) === 3 && is_numeric(substr($code, 1, strlen($code)))) {
            $results = $this->service->fromCode($code);
            
            if ($results) {
                return new JsonResponse(
                    $this->dto->transform($results)
                );
            }
            
            return new JsonResponse(
                ['message' => 'No match found'],
                404
                );
        } else {
            return new JsonResponse(
                ['message' => 'Code provided is not a valid code'],
                400
            );
        }
    }

    /**
     * @AltoRoute(
     *  path="/domaine/[a:partial]",
     *  name="partial_domain"
     * )
     *
     * Get domain from both name or code
     * @return Response
     */
    public function nameOrCode(string $partial): Response {
        if (strlen($partial) === 3 && is_numeric(substr($partial, 1, strlen($partial)))) {
            $results = $this->service->fromCode($partial);
        } else {
            $results = $this->service->fromName($partial);
        }
        
        if ($results) {
            return new JsonResponse(
                $this->dto->transform($results)
            );
        }
        
        return new JsonResponse(
            ['message' => 'No match found'],
            404
            );
    }
    
    /**
     * @AltoRoute(
     *  path="/domaine",
     *  name="domaine_add",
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
        
        foreach ($dto->paramContent() as $property => $value) {
            if ($property !== 'id') {
                $setter = 'set' . ucfirst($property);
                if (method_exists($entity, $setter)) {
                    // Reflect the method
                    $method = new \ReflectionMethod($entity, $setter);
                    $parameters = $method->getParameters();
                    if ($parameters[0]->getClass() !== null) {
                        if ($parameters[0]->getClass()->getName() === 'DateTimeInterface') {
                            $value = new \DateTime();
                        }
                    }
                    $entity->$setter($value);
                }
            }
        }
        
        return new JsonResponse(
            $this->dto->transform($this->save($entity))
            );
    }
    
    /**
     * @AltoRoute(
     *  path="/domaine",
     *  name="domaine_update",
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
        
        foreach ($dto->paramContent() as $property => $value) {
            if ($property !== 'id') {
                $setter = 'set' . ucfirst($property);
                if (method_exists($entity, $setter)) {
                    // Reflect the method
                    $method = new \ReflectionMethod($entity, $setter);
                    $parameters = $method->getParameters();
                    if ($parameters[0]->getClass() !== null) {
                        if ($parameters[0]->getClass()->getName() === 'DateTimeInterface') {
                            $value = new \DateTime();
                        }
                    }
                    $entity->$setter($value);
                }
            }
        }
        return new JsonResponse(
            $this->dto->transform($this->save($entity))
            );
    }
    
    private function save($entity): Entity {
        $entity = $this->service->save($entity);
        $this->service->commit();
        
        return $entity;
    }
}