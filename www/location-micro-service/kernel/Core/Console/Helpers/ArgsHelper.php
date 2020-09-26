<?php
namespace IDea\Core\Console\Helpers;

use IDea\Core\Console\Argument\Argument;

final class ArgsHelper {
    /**
     * Determine if $input begins with a '-'
     * @param string $input
     * @return bool
     */
    public static function isAnArg(string $input): bool {
        return substr($input, 0, 1) === '-';
    }
    
    public static function get(string $arg, array $args) {
        foreach ($args as $argument) {
            if ($argument->have($arg)) {
                return $argument;
            }
        }
        return false;
    }
}

