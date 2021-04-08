<?php
namespace Ctb\Services;

use IDea\Core\Mailer\Mailer;

final class SendMail extends Mailer {

    public function __construct() {
        parent::__construct();
        
        $this->setConfig();
    }
    
    public function send(): array {
        return parent::send();
    }
    
    private function setConfig() {
        $this->setFrom('jean-luc.a@ideafactory.fr', 'Centre Toulousain du Bénévolat');
        $this->addReplyTo('jean-luc.a@ideafactory.fr', 'Centre Toulousain du Bénévolat');
        
        $this->addAddress('jla.webprojet@gmail.com', 'Association Test');
        
        $this->Subject = 'SendMail test';
        
        $this->msgHTML('<h1>Send Mail Test</h1>');
    }
}

