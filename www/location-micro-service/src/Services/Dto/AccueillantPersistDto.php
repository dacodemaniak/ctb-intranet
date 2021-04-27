<?php
namespace Ctb\Services\Dto;

use \IDea\Core\ORM\Dto\PersistDto;

final class AccueillantPersistDto extends PersistDto {

    public function __construct()  {
        parent::__construct();
    }
    
    public function transform($dataset, $entity=null): ?array {
        parent::transform($dataset);
        return $this->dto;
    }
    
}

