<?php
namespace IDea\Core\Mailer;

use \PHPMailer\PHPMailer\PHPMailer;
use \PHPMailer\PHPMailer\SMTP;
use \PHPMailer\PHPMailer\Exception;


use IDea\Core\Config\Environment;

abstract class Mailer extends PHPMailer {

    public function __construct() {
        parent::__construct();
        
        $this->setConfig();
    }
    
    public function send(): array {
        
        try {
            parent::send();
            return [
                'status' => 200,
                'message' => 'Mail was sent'
            ];
        } catch (Exception $e) {
            return [
                'status' => 400,
                'message' => $e->getMessage()
            ];
        } catch (\Exception $e) {
            return [
                'status' => 500,
                'message' => $e->getMessage()
            ];
        }
    }
    
    private function setConfig() {
        new Environment();
        
        $this->isSMTP();
        
        $this->Host = $_ENV['MAIL_HOST'];
        
        if (array_key_exists('HTTPS', $_SERVER) && $_SERVER['HTTPS'] === 'on') {
            $this->Port = 465;
        } else {
            $this->Port = 587;
        }
        
        $this->Port = 25;
        
        $this->SMTPAuth = true;
        $this->Username = $_ENV['MAIL_USERNAME'];
        $this->Password = $_ENV['MAIL_PASSWORD'];
        
    }
}

