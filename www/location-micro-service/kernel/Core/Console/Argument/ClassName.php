<?php
namespace IDea\Core\Console\Argument;

use IDea\Core\Console\Argument\Argument;

final class ClassName extends Argument {
    public function __construct() {
        $this->longName = '--class';
        $this->shortName = '-c';
        $this->mayHaveValue = true;
        $this->propertyName = 'classname';
    }
}

