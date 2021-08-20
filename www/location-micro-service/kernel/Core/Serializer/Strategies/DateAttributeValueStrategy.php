<?php
namespace IDea\Core\Serializer\Strategies;

final class DateAttributeValueStrategy implements AttributeValueStrategyInterface
{

    public function getValue($value) {
        if ($value == null) {
            return '';
        }
        
        $date = new \DateTime($value);
        
        return $date->format('d-m-Y');
    }
}

