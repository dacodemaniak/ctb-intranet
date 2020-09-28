<?php
namespace IDea\Core\Serializer\Strategies;

interface TransformStrategyInterface {
    public function transform($data): string;
}

