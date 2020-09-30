<?php
namespace IDea\Core\Http\Cors;

use IDea\Core\Http\Request\Request;

final class Cors {
    /**
     * Check the preflight conditions
     */
    public static function preflight() {
        header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, PATCH, OPTIONS');
        
        if (array_key_exists('HTTP_ACCESS_CONTROL_REQUEST_HEADERS', $_SERVER)) {
            header('Access-Control-Allow-Headers: ' . $_SERVER['HTTP_ACCESS_CONTROL_REQUEST_HEADERS']);
        } else {
            header('Access-Control-Allow-Headers: Origin, X-Requested-With, Content-Type');
        }
    }
    
    /**
     * Send http headers before to process Response
     * @param Request $request
     */
    public static function security(?Request $request = null) {
        header('Access-Control-Allow-Origin: *');
        //header('Access-Control-Allow-Origin: ' . $request->getRequestOrigin());
        header('Access-Control-Allow-Credentials: false');
        header('Access-Control-Max-Age: 86400');
    }
}

