<?php
namespace Ctb\Controllers;

use IDea\Core\Http\Response\Response;
use IDea\Core\Http\Response\JsonResponse;
use IDea\Core\Http\Request\Request;
use IDea\Core\Annotations\AltoRoute;
use IDea\Core\Annotations\Body;
use IDea\Core\Controller\Controller;

use Ctb\Services\AccueillantService;


final class Accueillant extends Controller{

    /**
     * Service for Contact entity management
     * @var AccueillantService
     */
    private $service;
    
    public function __construct(AccueillantService $service) {}
    
    /**
     *
     * @AltoRoute(
     *  path="/accueillant",
     *  name="accueillant_all"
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
     *  path="/accueillant/shortlist",
     *  name="accueillant_shortlist"
     * )
     *
     **/
    
    public function shortList(): Response {
        return new JsonResponse(
            $this->service->shortList()
            );
    }
    
    /**
     *
     * @AltoRoute(
     *  path="/accueillant/active",
     *  name="accueillant_active"
     * )
     *
     **/
    public function active(): Response {
        return new JsonResponse(
            $this->service->active()
        );
        
    }
    /**
     *
     * @AltoRoute(
     *  path="/accueillant/[i:id]",
     *  name="accueillant_one"
     * )
     *
     **/
    public function one(int $id): Response {
        return new JsonResponse(
            $this->service->one($id)
        );
    }
    
    /**
     * @AltoRoute(
     *  path="/accueillant/check/[a:code]",
     *  name="accueillant_check"
     * )
     * @return Response
     */
    public function byCode(string $code): Response {
        return new JsonResponse($this->service->byCode($code));
    }
    
    /**
     * @AltoRoute(
     *  method="GET",
     *  path="/accueillant/user/[i:id]",
     *  name="accueillant_by_user_id"
     * )
     *
     * @param int $id
     * @return Response
     */
    public function byUserId(int $id): Response {
        return new JsonResponse(
            $this->service->byUserId($id),
            200
        );
    }
    
    
    /**
     * @AltoRoute(
     *  method="POST",
     *  path="/accueillant",
     *  name="accueillant_add"
     * )
     *
     *
     * @Body(
     *  dto=\Ctb\Services\Dto\AccueillantPersistDto::class
     * )
     * 
     * @return Response
     */
    public function save(\Ctb\Services\Dto\AccueillantPersistDto $dto): Response {
        $result = $this->service->save($dto->dto()[0]);
        return new JsonResponse(
            ['message' => $result['message']],
            $result['status']
        );
    }
    
    /**
     * @AltoRoute(
     *  method="PUT",
     *  path="/accueillant",
     *  name="accueillant_update"
     * )
     *
     *
     * @Body(
     *  dto=\Ctb\Services\Dto\AccueillantPersistDto::class
     * )
     *
     * @return Response
     */
    public function update(\Ctb\Services\Dto\AccueillantPersistDto $dto): Response {
        $result = $this->service->save($dto->dto()[0]);
        return new JsonResponse(
            ['message' => $result['message']],
            $result['status']
        );
    }
    
    /**
     * @AltoRoute(
     *  method="DELETE",
     *  path="/accueillant/[i:id]",
     *  name="accueillant_remove"
     * )
     *
     *
     * @return Response
     */
    public function delete(int $id): Response {
        $results = $this->service->delete($id);
        
        $result = $results['message'];
        
        $accueillantInterface = [];
        
        $accueillantInterface = [
            'id' => $result['id'],
            'entree' => $result['entree'],
            'nom' => $result['nom'],
            'prenom' => $result['prenom'],
            'email' => $result['email'],
            'code' => $result['code'],
            'user' => array_key_exists('user', $result) ? $result['user'] : null,
            'isActive' => $result['isActive'],
            'telephone' => $this->mergePhone($result['telephoneFixe'], $result['telephoneMobile'])
        ];
        return new JsonResponse(
            $accueillantInterface,
            $results['status']
        );
    }
    
    private function mergePhone(string $fixed, string $mobile): string {
        if (strlen($fixed) && strlen($mobile)) {
            return $fixed . ' - ' . $mobile;
        } else {
            if (strlen($fixed)) {
                return $fixed;
            }
        }
        return $mobile;
    }
 }

