<?php
namespace Ctb\Controllers;

use IDea\Core\Controller\Controller;
use IDea\Core\Http\Response\Response;
use IDea\Core\Http\Response\JsonResponse;
use IDea\Core\Http\Request\Request;
use IDea\Core\Annotations\AltoRoute;
use IDea\Core\Annotations\Body;
use IDea\Core\Helpers\HashHelper\SecurePasswordHelper;
use Ctb\Services\Dto\UserDto;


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
    
    /**
     * @AltoRoute(
     *  path="/user/[a:username]",
     *  name="user_signin"
     * )
     *
     */
    public function signin(string $username, Request $request): Response {
        $credentials = $this->service->findUser($username);
        
        $password = $request->header->get('X-Credential');
        
        
        if ($credentials) {
            // Check for password
            $fullPassword = $credentials->getSalt() . $password . $credentials->getSalt();
            
            if (SecurePasswordHelper::isValidPassword($fullPassword, $credentials->getPassword())) {
                $dto = new UserDto();
                return new JsonResponse(
                    $dto->transform($credentials)
                );
            } else {
                return new JsonResponse(
                    ['error' => 'User is not authorized'],
                    401
                );
            }
        }
        
        return new JsonResponse(
            ['error' => 'User was not found'],
            404
        );
    }
}

