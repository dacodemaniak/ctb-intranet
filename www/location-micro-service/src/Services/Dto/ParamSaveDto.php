<?php
namespace Ctb\Services\Dto;

use IDea\Core\Serializer\Transform\TransformInterface;

final class ParamSaveDto implements TransformInterface {

    private $paramContent = [];
    
    public function __construct() {}

    public function paramContent(): array {
        return $this->paramContent;
    }
    
    public function transform($dataset, $entity=null): ?array {
        $this->paramContent = $dataset;
        
        return null;
    }
}

