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

use Ctb\Services\TypePosteService;
use Ctb\Controllers\Helpers\ParamController;
use Ctb\Services\Dto\ParamSaveDto;

use Ctb\Entities\Benevole;
use Ctb\Entities\Poste;

use Ctb\Entities\TypePoste as Entity;
use IDea\Core\ORM\EntityManager;

class TypePoste extends ParamController {
    
    /**
     * Controller constructor
     *  Inject parameter in sService attribute
     * @param \Ctb\Services\TypePosteService $service
     */
    public function __construct(\Ctb\Services\TypePosteService $service) {
        parent::__construct();
        
        $this->dto
        ->setParamClass(\Ctb\Entities\TypePoste::class)
        ->addEntityClass(Benevole::class, 'typesPoste')
        ->addEntityClass(Poste::class, 'type');
    }
    
    /**
     * @AltoRoute(
     *  path="/typeposte",
     *  name="all_type_poste"
     * )
     * @return Response
     */
    public function all(): Response {
        return parent::all();
    }
    
    /**
     * @AltoRoute(
     *  path="/affected/association/typeposte",
     *  name="affected_type_poste"
     * )
     * @return Response
     */
    public function affectedType(): Response {
        
        $results = $this->service->all();
        
        $types = [];
        
        $repository = EntityManager::getEntityManager()->getRepository(Entity::class);
        $posteRepository = EntityManager::getEntityManager()->getRepository(Poste::class);
        foreach ($results as $type) {
            $typePoste = $repository->find($type['id']);
            if (count($typePoste->getPostes())) {
                foreach($typePoste->getPostes() as $poste) {
                    $types = $this->_populate($types, $type);
                }
            }
        }
        
        if ($results) {
            return new JsonResponse(
                $this->dto->transform($types)
            );
        }
        
        return new JsonResponse(
            ['message' => 'No match found'],
            404
        );
        
    }
    
    /**
     * @AltoRoute(
     *  path="/typeposte/[a:code]",
     *  name="typeposte_bycode"
     * )
     * @return Response
     */
    public function byCode(string $code): Response {
        return parent::byCode($code);
    }
    
    /**
     * @AltoRoute(
     *  path="/typeposte",
     *  name="typeposte_add",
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
     *  path="/typeposte",
     *  name="typeposte_update",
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
     *  path="/typeposte/[i:id]",
     *  name="toggle_typeposte",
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
    
    private function _populate(array $types, array $type): array {
        $found = false;
        foreach ($types as $existingType) {
            if ($type['id'] === $existingType['id']) {
                $found = true;
            }
        }
        if (!$found) {
            $types[] = $type;
        }
        
        return $types;
    }
}