<?php
namespace Ctb\Controllers\Helpers;

use IDea\Core\Controller\Controller;
use IDea\Core\Http\Response\Response;
use IDea\Core\Http\Response\JsonResponse;

use Ctb\Services\Dto\ParamDto;

abstract class ParamController extends Controller {
    /**
     * Service
     * @var \Ctb\Services\CategorieProfessionnelleService
     */
    protected $service;
    
    /**
     * Param DTO implementing Deletable
     * @var ParamDto
     */
    protected $dto;
    
    protected function __construct() {
        parent::__construct();
        
        $this->dto = new ParamDto();
    }
    
    public function all(): Response {
        $results = $this->service->all();
        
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
    
    public function byCode(string $code): Response {
        $result = $this->service->byCode($code);
        
        if ($result) {
            return new JsonResponse(
                ['message' => 'This code is used, cannot be duplicated'],
                409
                );
        }
        
        return new JsonResponse(
            ['message' => 'This code is available'],
            200
            );
    }
    
    public function toggleActiveStatus(int $id): Response {
        $results = $this->service->toggleStatus($id);
        if ($results) {
            return new JsonResponse(
                $this->dto->transform($results)
            );
        }
        
        return new JsonResponse(
            ['message' => 'Bad request'],
            424
        );
    }
}

