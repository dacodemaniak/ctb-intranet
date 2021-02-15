<?php
namespace Ctb\StackBuilder;

use IDea\Core\Console\Stack\StackConsole;

final class SituationSocialeStack extends StackConsole {
    /**
     * Folders to create file in
     * @var array
     */
    private $targetFolders = [
        'Repositories',
        'Services'    
    ];
    
    public function makeFiles() {
        $repositoryResult = $this->makeRepository($this->targetFolders[0]);
        $serviceResult = $this->makeService($this->targetFolders[1]);
        
        return array_merge($repositoryResult, $serviceResult);
    }
}

