<?php
namespace IDea\Services\Dto;

use IDea\Kernel;
use IDea\Core\Serializer\Transform\TransformInterface;

use IDea\Entities\Association;
use IDea\Entities\Contact;
use IDea\Entities\MotsCles;
use IDea\Entities\Domaine;
use IDea\Repositories\DomaineRepository;

final class AssociationAddDto implements TransformInterface {
    
    /**
     * 
     * @var Association
     */
    private $association;
    
    /**
     * 
     * @var Domaine
     */
    private $domaine;
    
    /**
     * @var Contact
     */
    private $mainContact;
    
    /**
     * 
     * @var Contact
     */
    private $associationContact;
    
    /**
     * 
     * @var MotsCles[]
     */
    private $keywords;
    
    public function __construct() {
        $this->association = new Association();
        
        $this->mainContact = new Contact();
        $this->associationContact = new Contact();
        $this->keywords = [];
    }
    
    public function transform($dataset): array {
        $association = $dataset['association'];
        
        foreach ($association as $property => $value) {
            if ($property !== 'domaine') {
                $setter = 'set' . ucfirst($property);
                // Reflect the method
                $method = new \ReflectionMethod($this->association, $setter);
                $parameters = $method->getParameters();
                if ($parameters[0]->getClass() !== null) {
                    if ($parameters[0]->getClass()->getName() === 'DateTimeInterface') {
                        $value = new \DateTime();
                    }
                }
                $this->association->$setter($value);
            }
        }

        
        // Main contact
        $contact = $dataset['mainContact'];
        foreach ($contact as $property => $value) {
            $setter = 'set' . $property;
            $this->mainContact->$setter($value);
        }
        
        // Main contact
        $contact = $dataset['associationContact'];
        foreach ($contact as $property => $value) {
            $setter = 'set' . $property;
            $this->associationContact->$setter($value);
        }
        
        // Keywords
        $keywords = $dataset['keywords'];

        
        return [
            'association' => $this->association,
            'domaine' => $dataset['association']['domaine'],
            'mainContact' => $this->mainContact,
            'associationContact' => $this->associationContact,
            'keywords' => $keywords
        ];
    }
}

