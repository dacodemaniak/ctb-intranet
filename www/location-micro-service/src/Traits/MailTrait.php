<?php
namespace Ctb\Traits;

use Ctb\Services\SendMail;
use Ctb\Entities\Orientation;
use \Setono\PhpTemplates\Engine\Engine;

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
        $engine = new Engine();
        $engine->addPath('var/templates');
        
        $benevoleFullName = $orientation->getBenevole()->getGenre() === 0 ? 'Mr ' : 'Mme ';
        $benevoleFullName .= strtoupper($orientation->getBenevole()->getNom()) . ' ';
        $benevoleFullName .= $orientation->getBenevole()->getPrenom();
        $assoVars = [
            'benevoleFullName' => $benevoleFullName,
            'posteDescription' => $orientation->getPoste()->getDescription(),
            'viewBenevole' => $orientation->getBenevole()->getDiffusionFiche(),
            'benevolePhone' => $orientation->getBenevole()->getTelephoneFixe() . ' ' . $orientation->getBenevole()->getTelephoneMobile(),
            'benevoleMail' => $orientation->getBenevole()->getEmail(),
        ];
        
        $associationMailContent = $engine->render(
            '@App/association',
            $assoVars
        );
        $associationTo = [
            'email' => $orientation->getPoste()->getAssociation()->getEmail(),
            'friendlyName' => $orientation->getPoste()->getAssociation()->getNom()
        ];
        
        $benevoleVars = [
            'associationName' => $orientation->getPoste()->getAssociation()->getNom(),
            'posteDescription' => $orientation->getPoste()->getDescription(),
            'associationPhone' => $orientation->getPoste()->getAssociation()->getTelephone(),
            'associationEmail' => $orientation->getPoste()->getAssociation()->getEmail(),
        ];
        $benevoleMailContent = $engine->render(
            '@App/benevole',
            $benevoleVars
        );
        $benevoleTo = [
            'email' => $orientation->getBenevole()->getEmail(),
            'friendlyName' => $benevoleFullName
        ];
        
        $this->send($associationTo, 'Proposition de Bénévolat', $associationMailContent);
        $this->send($benevoleTo, 'Proposition d\'orientation', $benevoleMailContent);
    }
    
}

