<?php
namespace Ctb\Services\Reducers;

final class PosteReducer {
    
    public function isActive(array $poste) {
        return $poste['isActive'];
    }
}

