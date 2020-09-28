<?php
namespace IDea\Core\Annotations;

/**
 * @Annotation
 * @Target("METHOD")
 */

final class Body implements CoreAnnotation {
    /**
     * Transformer class name
     * @var string
     */
    public $dto;
}

