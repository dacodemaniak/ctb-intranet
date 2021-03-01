<?php
namespace Ctb\Controllers;

use IDea\Core\Controller\Controller;
use IDea\Core\Http\Response\Response;
use IDea\Core\Http\Response\JsonResponse;
use IDea\Core\Http\Request\Request;
use IDea\Core\Annotations\AltoRoute;
use IDea\Core\Annotations\Body;


class User extends Controller {
    /**
     * Service for User entity management
     * @var \Ctb\Services\UserService
     */
    private $service;
    
    public function __construct(\Ctb\Services\UserService $service) {}
    
    /**
     * @AltoRoute(
     *  path="/user",
     *  method="POST",
     *  name="user_register"
     * )
     *
     * @Body(
     *  dto=\Ctb\Services\Dto\ParamSaveDto::class
     * )
     * Register a new User
     * @return Response
     */
    public function register(\Ctb\Services\Dto\ParamSaveDto $dto, Request $request): Response {
        $userData = $dto->paramContent();
        
        $result = $service->register($userData);
        
        if ($result !== null){
            return new JsonResponse(
                $service->register($userData)
            );
        }
        
        return new JsonResponse(
            ['error' => 'Something went wrong while User entity persisting'],
            501
        );
    }
}

