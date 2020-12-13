<?php
namespace IDea\Core\Http\Request\Exceptions;

use IDea\Core\Http\Response\Response;
use IDea\Core\Http\Response\JsonResponse;
use IDea\Kernel;

final class RouteNotFoundException extends \Exception {
    public function __construct(string $message, int $code = null, $previous = null) {
        parent::__construct($message, $code, $previous);
    }
    
    public function fallback(): Response {
        $uri = Kernel::create()->getRequest()->getRequestURI();
        $method = Kernel::create()->getRequest()->getRequestMethod();
        
        return new JsonResponse(
            [
                'message' => $this->getMessage(),
                'details' => 'URI : ' . $uri . ' Method : ' . $method,
                'code' => $this->getCode()
            ],
            400
        );
    }
}

