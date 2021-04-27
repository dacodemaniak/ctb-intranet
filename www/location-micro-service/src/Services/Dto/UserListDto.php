<?php
namespace Ctb\Services\Dto;

use ReallySimpleJWT\Token;

use IDea\Core\Config\Environment;

final class UserListDto extends Dto
{

    public function __construct() {
        parent::__construct();
    }
    
    public function transform($dataset, $entity=null): array {
        return parent::transform($dataset);
        
    }
}

