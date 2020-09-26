<?php
namespace IDea\Core\Serializer\Strategies;

use IDea\Core\Serializer\Strategies\TransformStrategyInterface;

final class DateTimeStrategy implements TransformStrategyInterface
{

    public function __construct(){}
    
    public function transform($datetime): string {
        return $datetime->format(\DateTime::ATOM);
    }
}

