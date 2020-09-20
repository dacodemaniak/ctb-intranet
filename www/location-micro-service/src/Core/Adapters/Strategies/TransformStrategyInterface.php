<?php
namespace IDea\Core\Adapters\Strategies;

interface TransformStrategyInterface {
    public function transform($data): string;
}

