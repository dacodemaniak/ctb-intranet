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

    public function get($data, $value = null): string {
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
    }
}

