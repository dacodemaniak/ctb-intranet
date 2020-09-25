<?php
namespace IDea\Core\Annotations;

/**
 * @Annotation
 * @Target("METHOD")
 */

final class Body {
    /**
     * Transformer class name
     * @var string
     */
    public $dto;
}

