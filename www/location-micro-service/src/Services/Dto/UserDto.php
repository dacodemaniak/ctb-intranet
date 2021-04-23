<?php
namespace Ctb\Services\Dto;

use ReallySimpleJWT\Token;

use IDea\Core\Config\Environment;
use IDea\Kernel;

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
        
        $request = Kernel::create()->getRequest();
        
        $route = $request->getMatchingRoute()->name();
        
        if ($route !== 'user_single') {
            $result['token'] = Token::create($result['id'], $_ENV['TOKEN_SECRET'], $expirationTime, 'localhost');
            
            return $this->removeId($result);
        } else {
            return $result;
        }
        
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

