<?php
namespace IDea\Core\Serializer\Strategies;

final class BooleanAttributeValueStrategy implements AttributeValueStrategyInterface
{

    public function getValue($value) {
        if ($value == null) {
            return 0;
        }
        
        return $value ? 1 : 0;
    }
}

