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
    
    public static function toPascalCase(string $arg): string {
        return ucfirst(str_replace(' ', '', ucwords(str_replace('-', ' ', $arg))));
    }
    
    public static function toKebabCase(string $arg): string {
        preg_match_all('!([A-Z][A-Z0-9]*(?=$|[A-Z][a-z0-9])|[A-Za-z][a-z0-9]+)!', $arg, $matches);
        $output = $matches[0];
        foreach ($output as &$match) {
            $match = $match == strtoupper($match) ? strtolower($match) : lcfirst($match);
        }
        return implode('-', $output);
    }
    
    public static function toSnakeCase(string $arg): string {
        preg_match_all('!([A-Z][A-Z0-9]*(?=$|[A-Z][a-z0-9])|[A-Za-z][a-z0-9]+)!', $arg, $matches);
        $output = $matches[0];
        foreach ($output as &$match) {
            $match = $match == strtoupper($match) ? strtolower($match) : lcfirst($match);
        }
        return implode('_', $output);
    }
    
    
    public static function toInitials(string $arg): string {
        $words = explode('-', $arg);
        
        if (count($words) === 1) {
            return substr($words[0], 0, 1);
        }
        
        $initials = '';
        foreach($words as $word) {
            $initials .= substr($word, 0, 1);
        }
        return $initials;
    }
}

