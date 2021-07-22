<?php
namespace Ctb\Controllers;

use Ctb\Traits\MailTrait;
use IDea\Core\Controller\Controller;
use IDea\Core\Http\Response\Response;
use IDea\Core\Http\Response\JsonResponse;
use IDea\Core\Annotations\AltoRoute;

final class TestMail extends Controller {
    
    use MailTrait;
    
    public function __construct() {}
    
    /**
     * @AltoRoute(
     *  path="/mail/test",
     *  name="mail_test"
     * )
     *
     * Get the full association list
     * @return Response
     */
    public function sendTestMail(): Response {
        $result = $this->test();
        return new JsonResponse(
            $result
        );
    }
}

