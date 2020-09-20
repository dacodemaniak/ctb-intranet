<?php
namespace IDea\Core\Adapters\Strategies;

use IDea\Core\Adapters\Strategies\TransformStrategyInterface;

final class DateTimeStrategy implements TransformStrategyInterface
{

    public function __construct(){}
    
    public function transform($datetime): string {
        return $datetime->format(\DateTime::ATOM);
    }
}

