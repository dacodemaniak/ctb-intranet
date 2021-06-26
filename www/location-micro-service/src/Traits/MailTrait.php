<?php
namespace Ctb\Traits;

use Ctb\Services\SendMail;
use Ctb\Entities\Orientation;

trait MailTrait {
    public function test(): array {
        $mailer = new SendMail();
        $mailer->to('jla.webprojet@gmail.com', 'Association Test');
        $mailer->setSubject('Test Mail');
        $mailer->setContent('<h1>Test d\'envoi de mail</h1>');
        
        return $mailer->send();
    }
    
    public function send(array $to, string $subject, string $content): array {
        $mailer = new SendMail();
        
        $mailer->addAddress($to['email'], $to['friendlyName']);
        
        $mailer->Subject = $subject;
        
        $mailer->msgHTML($content);
        
        return $mailer->send();
        
    }
    
    public function sendOrientation(Orientation $orientation): array {
        
    }
    
}

