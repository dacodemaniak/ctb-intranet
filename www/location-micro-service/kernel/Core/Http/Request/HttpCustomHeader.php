<?php
namespace IDea\Core\Http\Request;

use IDea\Core\Http\HttpData;

final class HttpCustomHeader implements HttpData {

    /**
     * Header parsed datas
     * @var array
     */
    private $datas;
    
    public function __construct() {
        $this->datas = [];
        $this->process();
    }

    public function get($data, $value = null): ?string {
        if (array_key_exists($data, $this->datas)) {
            return $this->datas[$data];
        }
        
        if ($value !== null) {
            $this->datas[$data] = $value;
            return $value;
        }
        
        return null;
    }
    
    private function process(): void {
        foreach ($_SERVER as $header => $value) {
            if (substr($header, 0, 5) !== 'HTTP_') {
                continue;
            }
            $header = str_replace(' ', '-', ucwords(str_replace('_', ' ', strtolower(substr($header, 5)))));
            $this->datas[$header] = $value;
        }
        
        // Special considerations for Authorization
        $authHeader = null;
        
        if (array_key_exists('Authorization', $_SERVER)) {
            $authHeader = trim($_SERVER['Authorization']);
        } else if (array_key_exists('HTTP_AUTHORIZATION', $_SERVER)) {
            $authHeader = trim($_SERVER['HTTP_AUTHORIZATION']);
        } else if (function_exists('apache_request_headers')) {
            $headers = apache_request_headers();
            $headers = array_combine(array_map('ucwords', array_keys($headers)), array_values($headers));
            if (array_key_exists('Authorization', $headers)) {
                $authHeader = trim($headers['Authorization']);
            }
        }
        if ($authHeader !== null) {
            $this->datas['Authorization'] = $authHeader;
        }
    }
}

