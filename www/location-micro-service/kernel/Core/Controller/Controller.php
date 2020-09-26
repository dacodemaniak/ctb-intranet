<?php
namespace IDea\Core\Controller;

/**
 * @name Controller
 * @author IDea Factory (jean-luc.a@ideafactory.fr) - June 2020
 * @version 1.0.0
 * @category Abstract
 * @abstract Scheme class for controllers
 */

use IDea\Core\Controller\CallableInterface;
use IDea\Core\Http\Response\Response;

abstract class Controller  implements CallableInterface {

    public function __construct() {}

    /**
     * Override
     *
     * @param string $method
     * @param array $args
     *
     * @see Controller, CallableInterface
     */
    public function invoke(string $method, array $args): Response {
        return call_user_func_array([$this, $method], $args);
    }
}

