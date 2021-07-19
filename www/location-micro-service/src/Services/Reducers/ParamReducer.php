<?php
namespace Ctb\Services\Reducers;

final class ParamReducer {
    
    public function isActive(array $param) {
        return $param['isActive'];
    }
}

