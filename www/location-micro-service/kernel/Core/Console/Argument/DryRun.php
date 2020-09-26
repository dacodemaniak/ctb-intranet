<?php
namespace IDea\Core\Console\Argument;

use IDea\Core\Console\Argument\Argument;

final class DryRun extends Argument {
    public function __construct() {
        $this->longName = '--dry-run';
    }
}

