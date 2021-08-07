<?php
namespace Ctb\Services\Dto;

use IDea\Core\Helpers\HashHelper\Enigma;
use \IDea\Core\ORM\Dto\PersistDto;
use Ctb\Entities\Accueillant;

class AccountPersistDto extends UserPersistDto {

    public function __construct()  {
        parent::__construct();
    }
    
    public function transform($dataset, $entity=null): ?array {
        
        // Convert frontended crypted password
        $passwordComponents = explode(' ', $dataset['user']['password']);
        
        Enigma::setEnigmaKey($passwordComponents[2]);
        
        $enigmaDecrypted = Enigma::decrypt($passwordComponents[1]);
        
        $dataset['user']['password'] = $enigmaDecrypted;
        
        parent::transform($dataset);
        
        $this->dto[0]->setAccueillant($this->entityManager->getRepository(Accueillant::class)->find($dataset['user']['accueillantId']));
        
        return $this->dto;
    }
    
}

