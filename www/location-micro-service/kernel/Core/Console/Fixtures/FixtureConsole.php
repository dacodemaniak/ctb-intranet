<?php
namespace IDea\Core\Console\Fixtures;

use IDea\Kernel;
use IDea\Core\Console\Console;
use IDea\Core\Console\Argument\DryRun;
use IDea\Core\Console\Argument\File;
use IDea\Core\Console\Helpers\InOut;

class FixtureConsole extends Console {
    /**
     * Decides whether commit have to be done or not. Default to commit
     *  --dry-run modifier will set attribute to true
     * @var string
     */
    private $noCommit = false;
    
    protected function __construct() {
        
        
        $this->availableArgs = [
            new DryRun(),
            new File(),
        ];
        
        $this->folders = [
            'Fixtures',
            'Fixture',
        ];
        
        
        
        parent::__construct();
        
        $this->runnableClassName = ucfirst($_SERVER['argv'][1]) . 'Fixture';
    }
    
    public static function getInstance(): ?Console {
        if (strpos(php_sapi_name(), 'cli') !== false) {
            if (!self::$console) {
                self::$console = new FixtureConsole();
            }
            return self::$console;
        }
        
        throw new \Exception('Cannot run Console out of a CLI context !');
    }
    
    /**
     * Invoke load data method after Fixture instance setting
     */
    public function run() {
        foreach($this->args as $arg) {
            if ($arg instanceof DryRun) {
                $this->runnableInstance->toggleCommitMode();
            }
            if ($arg instanceof File) {
                $this->runnableInstance->setImportFilename($arg->value());
            }
        }
        
        $result = $this->runnableInstance->loadData();
        
        InOut::info($result);
    }
    
    public function checkConfig(): bool {
        if (($folder = $this->runnableClassExists()) === false) {
            $this->errors[] = [
                ['Runnable class file :', 'normal'],
                [$this->runnableClassName . '.php', 'colored'],
                [' was not found in Fixture folder', 37]
            ];
            $this->canRun = false;
        }
        
        
        $class = "\\" . Kernel::create()::$appNameSpace . $folder . "\\" . $this->runnableClassName;
        
        if ($this->canRun) {
            if (($this->runnableInstance = $this->isRunnable($class)) === false) {
                $this->errors[] = [
                    ['Class :', 'normal'],
                    [$class, 'colored'],
                    [ 'is not Runnable', 'normal']
                ];
                $this->canRun = false;
            }
        }

        
        return $this->canRun;
    }
    
    public function displayConfiguration() {
        InOut::info([
            ['About to process', 'normal'],
            [$this->runnableClassName, 'colored']
        ]);
        if (is_array($this->args) && count($this->args)) {
            foreach ($this->args as $arg) {
                if ($arg instanceof DryRun) {
                    InOut::info([
                        ['Running', 'normal'],
                        ['--dry-run mode', 'colored'],
                        ['Mean no data will be persisted', 37]
                    ]);
                }
                if ($arg instanceof File) {
                    InOut::info([
                        ['Extracting data from import file', 'normal'],
                        [$arg->value(), 'colored']
                    ]);
                }
            }
        } else {
            InOut::info([
                ['Running without args', 'normal']
            ]);
        }
    }
    
    /**
     * Change noCommit attribute value to true
     * @return self
     */
    public function noCommit(): self {
        $this->noCommit = true;
        
        return $this;
    }
}

