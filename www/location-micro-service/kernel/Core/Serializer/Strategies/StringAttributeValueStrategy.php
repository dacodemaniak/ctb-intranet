<?php
namespace IDea\Core\Serializer\Strategies;

final class StringAttributeValueStrategy implements AttributeValueStrategyInterface
{

    public function getValue($value) {
        return '"' . str_replace('"', '\"', $value) . '"';
    }
}

