<?php
namespace Ctb\Services\Reducers;

final class AccueillantReducer
{

    public function isActive(array $item) {
        return $item['isActive'];
    }
}

