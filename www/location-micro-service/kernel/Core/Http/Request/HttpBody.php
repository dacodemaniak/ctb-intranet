<?php
namespace IDea\Core\Http\Request;

/**
 * @name HttpBody
 * @author IDea Factory (jean-luc.a@ideafactory.fr) - June 2020
 * @version 1.0.0
 * @namespace Memory\Common\Http
 * @see Memory\Common\Http\HttpData
 */

use IDea\Core\Http\HttpData;


class HttpBody implements HttpData
{
    /**
     * QueryString parsed datas
     * @var array
     */
    private $datas;
    
    public function __construct() {
        $this->datas = [];
        $this->process();
    }
    
    /**
     * Get full request body
     * @return array
     */
    public function getBody(): array {
        return $this->datas;
    }
    
    /**
     * @Override
     * 
     * @param string $data
     * @param string $value
     * @return string
     */
    public function get(string $data, string $value = null): string {
        if (array_key_exists($data, $this->datas)) {
            return $this->datas[$data];
        }
        
        if ($value !== null) {
            $this->datas[$data] = $value;
            return $value;
        }
        
        return null;
        
    }
    
    /**
     * Process raw inputs to get body values
     */
    private function process(): void {
        $datas = json_decode(file_get_contents("php://input"), true);
        if ($datas) {
            foreach($datas as $data => $value) {
                $this->datas[$data] = $value;
            }
        }
    }
}

