<?php
namespace IDea\Core\Http\Cors;

use IDea\Core\Http\Request\Request;

final class Cors {
    /**
     * Check the preflight conditions
     */
    public static function preflight() {
        header('Access-Control-Allow-Methods: GET, POST, OPTIONS, PUT, DELETE, PATCH');
        header('Access-Control-Allow-Origin: *');
        
        if (array_key_exists('HTTP_ACCESS_CONTROL_REQUEST_HEADERS', $_SERVER)) {
            header('Access-Control-Allow-Headers: Authorization ' . $_SERVER['HTTP_ACCESS_CONTROL_REQUEST_HEADERS']);
        } else {
            header('Access-Control-Allow-Headers: Authorization, Origin, X-Requested-With, Content-Type, Accept, Access-Control-Allow-Headers');
        }
        
        if (array_key_exists('REQUEST_METHOD', $_SERVER) && $_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
            http_response_code(200);
            exit(0);
        }
    }
    
    /**
     * Send http headers before to process Response
     * @param Request $request
     */
    public static function security(?Request $request = null) {
        
        //header('Access-Control-Allow-Origin: ' . $request->getRequestOrigin());
        header('Access-Control-Allow-Credentials: false');
        header('Access-Control-Max-Age: 86400');
    }
}

