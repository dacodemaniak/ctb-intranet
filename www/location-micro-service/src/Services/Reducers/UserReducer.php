<?php
namespace Ctb\Services\Reducers;

final class UserReducer {
    public function notAdmin(array $user): bool {
        return !$user['isAdmin'];
    }
}

