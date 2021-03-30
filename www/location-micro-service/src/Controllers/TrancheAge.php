<?php
namespace Ctb\Controllers;

/**
 * @name TrancheAge
 * @author IDea Factory (jean-luc.a@ideafactory.fr) - Jan. 2021
 * @version 1.0.0
 * @category Controller
 * @abstract Handle routes for TrancheAge management
 */


use IDea\Core\Http\Response\Response;
use IDea\Core\Http\Response\JsonResponse;

use IDea\Core\Http\Request\Request;
use IDea\Core\Annotations\AltoRoute;

use IDea\Core\Annotations\Body;

use Ctb\Services\TrancheAgeService;
use Ctb\Controllers\Helpers\ParamController;
use Ctb\Services\Dto\ParamSaveDto;

use Ctb\Entities\Poste;
use Ctb\Entities\TrancheAge as Entity;

class TrancheAge extends ParamController {
    
    /**
     * Controller constructor
     *  Inject parameter in sService attribute
     * @param \Ctb\Services\TypePosteService $service
     */
    public function __construct(\Ctb\Services\TrancheAgeService $service) {
        parent::__construct();
        
        $this->dto
            ->setParamClass(\Ctb\Entities\TrancheAge::class)
            ->addEntityClass(Poste::class, 'tranches');
    }
    
    /**
     * @AltoRoute(
     *  path="/trancheage",
     *  name="all_tranche_age"
     * )
     * @return Response
     */
    public function all(): Response {
        return parent::all();
    }
    
    /**
     * @AltoRoute(
     *  path="/trancheage/[a:code]",
     *  name="trancheage_bycode"
     * )
     * @return Response
     */
    public function byCode(string $code): Response {
        return parent::byCode($code);
    }
    
    /**
     * @AltoRoute(
     *  path="/trancheage",
     *  name="trancheage_add",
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
     *  path="/trancheage",
     *  name="trancheage_update",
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
    
    /**
     * @AltoRoute(
     *  path="/trancheage/[i:id]",
     *  name="toggle_trancheage",
     *  method="PATCH"
     * )
     * @return Response
     */
    public function toggleStatus(int $id): Response {
        return parent::toggleActiveStatus($id);
    }
    
    private function save($entity): Entity {
        $this->service->save($entity);
        $this->service->commit();
        
        return $entity;
    }
}