<?php
namespace IDea\Core\Console\Argument;

use IDea\Core\Console\Argument\Argument;

final class File extends Argument {
    public function __construct() {
        $this->longName = '--file';
        $this->shortName = '-f';
        $this->mayHaveValue = true;
        $this->propertyName = 'filename';
    }
}

