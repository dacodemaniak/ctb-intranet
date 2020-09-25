<?php
namespace IDea\Core\Serializer\Transform;

interface TransformInterface {
    public function transform($dataset): ?array;
}

