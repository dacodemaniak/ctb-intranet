<?php
namespace IDea\Core\Console\Helpers;

abstract class InOut {
    
    public static function info(array $args) {
        $output = "";
        
        foreach ($args as $arg) {
            if ($arg[1] !== 'colored') {
                if ($arg[1] === 'normal') {
                   $output .= "\033[0m "; 
                } else {
                    $output .= "\033[" . $arg[1] . "m";
                }
                
            } else {
                $output .= "\033[36m ";
            }
            
            $output .= $arg[0] . " \033[0m";
        }
        
        echo $output . "\n";
    }
    
    public static function error(array $args) {
        $output = "";
        
        foreach ($args as $arg) {
            if ($arg[1] !== 'colored') {
                if ($arg[1] === 'normal') {
                    $output .= "\033[0m ";
                } else {
                    $output .= "\033[" . $arg[1] . "m";
                }
                
            } else {
                $output .= "\033[31m ";
            }
            
            $output .= $arg[0] . " \033[0m";
        }
        
        echo $output . "\n";
    }
}

