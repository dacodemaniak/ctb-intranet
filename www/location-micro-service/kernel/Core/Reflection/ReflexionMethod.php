<?php
namespace IDea\Core\Reflection;

final class ReflexionMethod {
    
    public static function getReflectedMethod($instance, string $method) {
        try {
            return new \ReflectionMethod($instance, $method);
        } catch (\Exception $e) {
            return false;
        }
    }
}

