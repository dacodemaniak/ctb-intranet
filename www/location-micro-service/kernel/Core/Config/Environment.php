<?php
namespace IDea\Core\Config;

/**
 * @name Config
 * @author IDea Factory (jean-luc.a@ideafactory.fr) - June 2020
 * @version 1.0.0
 * @namespace IDea\Core\Config
 * @abstract Extract .env datas to make variables available in the Application
 *
 */

use Dotenv\Dotenv;

class Environment
{
    /**
     * Determine whether application runs in dev mode or not
     * @var boolean
     */
    private $isDevMode = true;
    
    public function __construct() {
        $dotEnv = Dotenv::createImmutable(__DIR__ . "/.." . "/.." . "/../");
        $dotEnv->load();
        
        if (array_key_exists('DEV_MODE', $_ENV)) {
            $this->isDevMode = $_ENV["DEV_MODE"];
        }
        
        $this->_setConfiguration();
    }
    
    private function _setConfiguration() {
        if ($this->isDevMode) {
            ini_set("display_errors", true);
            error_reporting(E_ALL);
        }
    }
}
