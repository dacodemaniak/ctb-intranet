<?php
namespace Ctb\Controllers;

use ReallySimpleJWT\Token;

use IDea\Core\Controller\Controller;
use IDea\Core\Http\Response\Response;
use IDea\Core\Http\Response\JsonResponse;
use IDea\Core\Http\Request\Request;
use IDea\Core\Annotations\AltoRoute;
use IDea\Core\Annotations\Body;
use IDea\Core\Config\Environment;
use IDea\Core\Helpers\HashHelper\SecurePasswordHelper;

use Ctb\Services\Dto\UserDto;
use Ctb\Services\Reducers\UserReducer;
use Ctb\Services\Dto\AccountPersistDto;
use Ctb\Entities\User as Entity;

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
        
        
        $result = $this->service->register($userData);
        
        if ($result !== null){
            
            return new JsonResponse(
                $result
            );
        }
        
        return new JsonResponse(
            ['error' => 'Something went wrong while User entity persisting'],
            501
        );
    }
    
    /**
     * @AltoRoute(
     *  path="/user/account",
     *  method="POST",
     *  name="user_account_register"
     * )
     *
     * @Body(
     *  dto=\Ctb\Services\Dto\AccountPersistDto::class
     * )
     * Register a new User for an Accueillant entity
     * @return Response
     */
    public function addAccount(AccountPersistDto $dto): Response {
        $entity = $dto->dto()[0];
        
        $result = $this->service->registerAccount($entity);
        
        if ($result !== null){
            
            return new JsonResponse(
                $result
            );
        }
        
        return new JsonResponse(
            ['error' => 'Something went wrong while User entity persisting'],
            400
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
    
    /**
     * @AltoRoute(
     *  path="/authorization",
     *  name="authorization"
     * )
     *
     */
    public function getAuthorization(Request $request): Response {
        
        $authorization = $request->header->get('Authorization');
        
        
        if (substr($authorization, 0, 7) === 'Bearer ') {
            $token = explode(' ', $request->header->get('Authorization'))[1];
            
            // Retreive id from token
            new Environment();
            $payload = Token::getPayLoad($token, $_ENV['TOKEN_SECRET']);
            
            
            $user = $this->service->byId($payload['user_id']);
            
            
            $dto = new UserDto();
            return new JsonResponse(
                $dto->transform($user)
            );
            
        }
        
        return new JsonResponse(
            ['error' => 'User was not found'],
            404
        );
    }
    
    /**
     * @AltoRoute(
     *  path="/user",
     *  name="user_list"
     * )
     */
    public function all(): Response {
        $results = $this->service->all();
        $filtered = array_filter($results, [new UserReducer(), 'notAdmin']);
        $final = [];
        foreach ($filtered as $user) {
            $final[] = $user;
        }
        
        return new JsonResponse(
            $final
        );  
    }
    
    /**
     * @AltoRoute(
     *  path="/user/single/[i:id]",
     *  name="user_single"
     * )
     */
    public function one(int $id): Response {
        $dto = new UserDto();
        return new JsonResponse(
            $dto->transform($this->service->byId($id)),
            200
        );
    }
    
    /**
     * @AltoRoute(
     *  method="PUT",
     *  path="/user",
     *  name="user_update"
     * )
     *
     *
     * @Body(
     *  dto=\Ctb\Services\Dto\UserPersistDto::class
     * )
     *
     * @return Response
     */
    public function update(\Ctb\Services\Dto\UserPersistDto $dto): Response {
        $result = $this->service->update($dto->dto()[0]);
        return new JsonResponse(
            ['message' => $result['message']],
            $result['status']
        );
    }
    
    /**
     * @AltoRoute(
     *  method="PATCH",
     *  path="/user",
     *  name="user_password_update"
     * )
     *
     *
     * @Body(
     *  dto=\Ctb\Services\Dto\UserPasswordDto::class
     * )
     *
     * @return Response
     */
    public function password(\Ctb\Services\Dto\UserPasswordDto $dto): Response {
        $result = $this->service->update($dto->getUser());
        return new JsonResponse(
            ['message' => $result['message']],
            $result['status']
        );
    }
}

