<?php
namespace Ctb\StackBuilder;

use IDea\Core\Console\Stack\StackConsole;
use IDea\Core\Console\Console;
use IDea\Core\Console\Runnable;

final class ParamStack implements Runnable {
    /**
     * Folders to create file in
     * @var array
     */
    private $targetFolders = [
        'Repositories',
        'Services',
        'Entities',
        'Fixtures',
        'Controllers'
    ];
    
    public function makeFiles(Console $console): array {
        $repositoryResult = $console->makeRepository($this->targetFolders[0]);
        $serviceResult = $console->makeService($this->targetFolders[1]);
        
        return array_merge($repositoryResult, $serviceResult);
    }
}

