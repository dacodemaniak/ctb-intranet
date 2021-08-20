<?php
namespace IDea\Core\Serializer\Strategies;

final class NumberAttributeValueStrategy implements AttributeValueStrategyInterface
{

    public function getValue($value) {
        return $value == null ? 0 : $value;
    }
}

