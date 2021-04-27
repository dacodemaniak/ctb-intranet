<?php
namespace IDea\Core\Serializer\Transform;

interface TransformInterface {
    /**
     * Transformation is processed in class that implements this Interface
     * Dataset is provided by the Request object and transform is fired at request processing
     * @param mixed | null $dataset
     * @return array|NULL
     */
    public function transform($dataset, $entity=null): ?array;
}

