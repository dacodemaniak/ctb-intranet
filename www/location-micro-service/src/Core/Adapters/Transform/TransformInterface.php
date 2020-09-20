<?php
namespace IDea\Core\Adapters\Transform;

interface TransformInterface {
    public function transform(array $dataset): array;
}

