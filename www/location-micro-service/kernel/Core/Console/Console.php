<?php
namespace IDea\Core\Console;

use IDea\Core\Config\Environment;
use IDea\Core\Console\Argument\ClassName;
use IDea\Core\Console\Argument\DryRun;
use IDea\Core\Console\Argument\File;
use IDea\Core\Console\Helpers\ArgsHelper;
use IDea\Core\Console\Runnable;
use IDea\Core\Console\Helpers\InOut;

abstract class Console {
    /**
     * Current instance of the Console object
     * @var Console
     */
    protected static $console;
    
    /**
     * Folders to inspect to
     * @var array
     */
    protected $folders;
    
    /**
     * Number of args sent
     * @var int
     */
    protected $argsNumber;
    
    /**
     * Arguments from Command Line
     * @var array
     */
    protected $args;
    
    /**
     * Available arguments for the current Runnable console
     * @var array
     */
    protected $availableArgs;
    
    /**
     * Class name for the runnable class to run
     * @var string
     */
    protected $runnableClassName;
    
    /**
     * Instance de la classe Runnable concernée
     * @var Runnable
     */
    protected $runnableInstance;
    
    /**
     * Errors logger
     * @var array
     */
    protected $errors;
    
    /**
     * Determine if the Runnable Class can run
     * @var bool
     */
    protected $canRun;
    
    protected function __construct() {
        // Load environment variables
        new Environment();
        
        $this->canRun = true;
        
        $this->availableArgs = [
            new DryRun(),
            new ClassName(),
            new File()
        ];
        
        $this->argsNumber = $_SERVER['argc'] - 1;
        $this->parseArgs();
        
    }
    
    /**
     * Class loader prototype
     * @return Console|NULL
     */
    abstract public static function getInstance(): ?Console;
    
    /**
     * Process specific configuration checking
     * @return bool
     */
    abstract public function checkConfig(): bool;
    
    
   abstract public function displayConfiguration();
   
   abstract public function run();
   
   /**
    * Output errors if ever
    */
   public function printErrors() {
       foreach ($this->errors as $error) {
           InOut::error($error);
       }
   }
   
    /**
     * Add a folder to the collection
     * @param string $folder
     * @return self
     */
    public function addFolder(string $folder): self {
        $this->folders[] = $folder;
        return $this;
    }
    
    /**
     * Sets folders attribute
     * @param array $folders
     * @return self
     */
    public function setFolders(array $folders): self {
        $this->folders = $folders;
        
        return $this;
    }
    
    /**
     * Parse CLI args and extract only args (short and long args)
     * @return self
     */
    private function parseArgs() {
        $this->args = [];
        if ($this->argsNumber > 1) {
            for ($i = 2; $i < count($_SERVER['argv']); $i++) {
                if (ArgsHelper::isAnArg($_SERVER['argv'][$i])) {
                    if (($arg = ArgsHelper::get($_SERVER['argv'][$i], $this->availableArgs)) !== false){
                        // Check for arg configuration
                        if ($arg->mayHaveValue()) {
                            if (!ArgsHelper::isAnArg($_SERVER['argv'][$i + 1])) {
                                $arg->value($_SERVER['argv'][$i + 1]);
                            }
                        }
                        $this->args[] = $arg;
                    }
                }
            }
        }
    }
    
    protected function runnableClassExists() {
        foreach ($this->folders as $folder) {
            $filename = __DIR__ . '/../../../src/' . $folder . '/' . $this->runnableClassName . '.php';
            if (file_exists($filename)) {
                return $folder;
            }
        }
        
        return false;
    }
    
    protected function isRunnable(string $class) {
        $reflectionClass = new \ReflectionClass($class);
        
        if ($reflectionClass->implementsInterface("\\IDea\\Core\\Console\\Runnable")) {
            return $reflectionClass->newInstance();
        }
        
        return false;
    }
    
    /**
     * Get argument value according Argument Class name
     * @param string $className
     * @return string|NULL
     */
    protected function getArg(string $className): ?string {
        
        foreach ($this->args as $arg) {
            if (is_a($arg, $className)) {
                return $arg->value();
            }
        }
        return null;
    }
}

