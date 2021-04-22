<?php
namespace Ctb\Services\Dto;

use ReallySimpleJWT\Token;

use IDea\Core\Config\Environment;

final class UserDto extends Dto
{

    public function __construct() {
        parent::__construct();
    }
    
    public function transform($dataset, $entity=null): array {
        $result = parent::transform($dataset);
        
        
        // Add JWT to final result
        new Environment();
        $expirationTime = time() + (3600 * 24);
        
        $result['token'] = Token::create($result['id'], $_ENV['TOKEN_SECRET'], $expirationTime, 'localhost');
        
        return $this->removeId($result);
        
    }
    
    private function removeId(array $initial): array {
        $final = [];
        
        foreach ($initial as $key => $value) {
            if ($key !== 'id') {
                $final[$key] = $value;
            }
        }
        
        return $final;
    }
}

