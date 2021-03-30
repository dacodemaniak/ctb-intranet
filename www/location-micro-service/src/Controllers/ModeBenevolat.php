<?php
namespace Ctb\Controllers;

/**
 * @name TypePoste
 * @author IDea Factory (jean-luc.a@ideafactory.fr) - Jan. 2021
 * @version 1.0.0
 * @category Controller
 * @abstract Handle routes for TypePoste management
 */


use IDea\Core\Http\Response\Response;
use IDea\Core\Http\Response\JsonResponse;
use IDea\Core\Http\Request\Request;
use IDea\Core\Annotations\AltoRoute;
use IDea\Core\Annotations\Body;

use Ctb\Services\ModeBenevolatService;
use Ctb\Services\Dto\ParamSaveDto;
use Ctb\Controllers\Helpers\ParamController;
use Ctb\Entities\Benevole;
use Ctb\Entities\Poste;
use Ctb\Entities\ModeBenevolat as Entity;

class ModeBenevolat extends ParamController {
    
    /**
     * Controller constructor
     *  Inject parameter in sService attribute
     * @param \Ctb\Services\TypePosteService $service
     */
    public function __construct(ModeBenevolatService $service) {
        parent::__construct();
        
        $this->dto
            ->setParamClass(\Ctb\Entities\ModeBenevolat::class)
            ->addEntityClass(Benevole::class, 'modes')
            ->addEntityClass(Poste::class, 'mode');
    }
    
    /**
     * @AltoRoute(
     *  path="/modebenevolat",
     *  name="all_mode_benevolat"
     * )
     * @return Response
     */
    public function all(): Response {
        return parent::all();
    }
    
    
    /**
     * @AltoRoute(
     *  path="/modebenevolat/[a:code]",
     *  name="mode_bycode"
     * )
     * @return Response
     */
    public function byCode(string $code): Response {
        return parent::byCode($code);
    }
    
    /**
     * @AltoRoute(
     *  path="/modebenevolat",
     *  name="modebenevolat_add",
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
     *  path="/modebenevolat",
     *  name="modebenevolat_update",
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
     *  path="/modebenevolat/[i:id]",
     *  name="toggle_mode",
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