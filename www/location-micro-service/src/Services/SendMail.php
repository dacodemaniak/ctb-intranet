<?php
namespace Ctb\Services;

use IDea\Core\Mailer\Mailer;
use IDea\Core\Config\Environment;

final class SendMail extends Mailer {

    public function __construct() {
        parent::__construct();
        
        $this->setConfig();
    }
    
    public function send(): array {
        $this->bcc('jla.webprojet@gmail.com', 'IDea Survey');
        return parent::send();
    }
    
    public function to(string $address, string $friendlyName) {
        $this->addAddress($address, $friendlyName); 
    }
    
    public function cc(string $address, string $friendlyName) {
        $this->addCc($address, $friendlyName);
    }
    
    public function bcc(string $address, string $friendlyName) {
        $this->addCc($address, $friendlyName);
    }
    
    public function setSubject(string $subject) {
        $this->Subject = $subject;
    }
    
    public function setContent(string $content) {
        $this->msgHTML($content);
    }
    
    private function setConfig() {
        new Environment();
        
        $this->setFrom($_ENV['FROM_ADDRESS'], $_ENV['FROM_NAME']);
        $this->addReplyTo($_ENV['FROM_ADDRESS'], $_ENV['FROM_NAME']);
        
        
        
        $this->CharSet = 'UTF-8';
        
    }
}

