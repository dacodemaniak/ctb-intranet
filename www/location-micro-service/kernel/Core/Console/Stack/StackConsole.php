<?php
namespace IDea\Core\Console\Stack;

use IDea\Core\Console\Console;
use IDea\Kernel;
use IDea\Core\Console\Argument\DryRun;
use IDea\Core\Console\Helpers\ArgsHelper;
use IDea\Core\Console\Helpers\InOut;
use IDea\Core\Console\Argument\ClassName;

class StackConsole extends Console {
    
    /**
     * Entity class name to make files
     * @var string
     */
    protected $entityClassName;
    
    /**
     * Entity alias name
     * @var string
     */
    protected $entityAlias;

    /**
     * If true, no file to generate
     * @var boolean
     */
    protected $noWrite = false;
    
    private $ln = "\n";
    
    protected function __construct() {

        
        $this->folders = [
            'StackBuilder'
        ];
        
        parent::__construct();
        
        $this->runnableClassName = ArgsHelper::toPascalCase($_SERVER['argv'][1]) . 'Stack';
        
        // Sets entity class name and alias from Class arg
        $this->entityClassName = $this->getArg(ClassName::class);
        $this->entityAlias = ArgsHelper::toInitials(ArgsHelper::toCamelCase($this->entityClassName));
        
    }

    public function checkConfig(): bool {
        if (($folder = $this->runnableClassExists()) === false) {
            $this->errors[] = [
                ['Runnable class file :', 'normal'],
                [$this->runnableClassName . '.php', 'colored'],
                [' was not found in Stack folder', 37]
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


    public function run() {
        foreach($this->args as $arg) {
            if ($arg instanceof DryRun) {
                $this->noWrite = true;
            }
        }
        
        $result = $this->runnableInstance->makeFiles($this);
        
        InOut::info($result);
    }

    public static function getInstance(): ?Console {
        if (strpos(php_sapi_name(), 'cli') !== false) {
            if (!self::$console) {
                self::$console = new StackConsole();
            }
            return self::$console;
        }
        
        throw new \Exception('Cannot run Console out of a CLI context !');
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
                        ['Mean files were not created', 37]
                    ]);
                }
                
                if ($arg instanceof ClassName) {
                    InOut::info([
                        ['Generating stack for ', 'normal'],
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
    
    public function makeRepository(string $filePath) {
        $realFilePath = __DIR__ . '/../../../../src/' . $filePath;
        $fileName = $this->entityClassName . 'Repository.php';
        
        $fileContent = '<?php' . $this->ln;
        
        $fileContent .= 'namespace ' . Kernel::create()::$appNameSpace . 'Repositories;' . $this->ln;
        
        // Use statements
        $fileContent .= 'use Doctrine\Persistence\Mapping\ClassMetadata;' . $this->ln;
        $fileContent .= 'use Doctrine\ORM\EntityManagerInterface;' . $this->ln;
        $fileContent .= 'use ' . Kernel::create()::$coreNameSpace . 'Core\\ORM\\Repository\CommonRepository;' . $this->ln;
        
        $fileContent .= 'use ' . Kernel::create()::$appNameSpace . 'Entities\\' . $this->entityClassName . ';' . $this->ln;
        
        // Class name
        $fileContent .= 'class ' . $this->entityClassName . 'Repository extends CommonRepository {' . $this->ln;
        
        // Constructor
        $fileContent .= "\t" . 'public function __construct(EntityManagerInterface $em, ClassMetadata $class) {' . $this->ln;
        $fileContent .= "\t\t" . 'parent::__construct($em, $class);' . $this->ln . $this->ln;
        $fileContent .= "\t\t" . '$this->class = ' . $this->entityClassName . '::class;' . $this->ln;
        $fileContent .= "\t\t" . '$this->alias = \'' . $this->entityAlias . '\';' . $this->ln;
        $fileContent .= "\t}" . $this->ln . $this->ln; // End of Constructor
        

        // Standard all method
        $fileContent .= "\t" . '/**' . $this->ln;
        $fileContent .= "\t" . ' * Returns all of ' . $this->entityClassName . $this->ln;
        $fileContent .= "\t" . ' * @return array' . $this->ln;
        $fileContent .= "\t" . ' */' . $this->ln;
        $fileContent .= "\t" . 'public function all(): array {' . $this->ln;
        $fileContent .= "\t\t" . '$query = $this->setQuery()->getQuery();' . $this->ln;
        $fileContent .= "\t\t" . 'try {' . $this->ln;
        $fileContent .= "\t\t\t" . 'return $query->execute();' . $this->ln;
        $fileContent .= "\t\t" . '} catch (Doctrine\\ORM\\Query\\QueryException $e) {' . $this->ln;
        $fileContent .= "\t\t\t" . 'return [];' . $this->ln;
        $fileContent .= "\t\t" . '}' . $this->ln;
        $fileContent .= "\t" . '}' . $this->ln; // End of standard all method
        
        $fileContent .= '}'; // End of Class
        
        $info[] = ['Generated repository File : ' . $fileName, 'colored'];
        $info[] = [$fileContent, 'normal'];
        
        if (!$this->noWrite) {
            // Process writing
            $writeFile = $realFilePath . '/' . $fileName;
            if (!file_exists($writeFile)) {
                $info[] = ['And was written to : ', 'normal'];
                $info[] = [$realFilePath, 'colored'];
                
                $fs = fopen($writeFile, 'w+');
                fwrite($fs, $fileContent);
                fclose($fs);
            } else {
                $info[] = ['File : ', 'normal'];
                $info[] = [$fileName . ' already exists', 'colored'];
                $info[] = ['Nothing was done', 'normal'];
            }
        }
        
        return $info;

    }
    
    public function makeService(string $filePath) {
        $realFilePath = __DIR__ . '/../../../../src/' . $filePath;
        $fileName = $this->entityClassName . 'Service.php';
        
        $fileContent = '<?php' . $this->ln;
        
        $fileContent .= 'namespace ' . Kernel::create()::$appNameSpace . 'Services;' . $this->ln;
        
        // Use statements
        $fileContent .= 'use ' . Kernel::create()::$coreNameSpace . 'Core\ORM\EntityManager as EntityManager;' . $this->ln;
        $fileContent .= 'use ' . Kernel::create()::$appNameSpace . 'Entities\\' . $this->entityClassName . ';' . $this->ln;
        
        // Class name
        $fileContent .= 'class ' . $this->entityClassName . 'Service {' . $this->ln;
        
        // Private instance members
        $fileContent .= "\t" . '/**' . $this->ln;
        $fileContent .= "\t" . ' * Global Doctrine Entity Manager (persistence and more...)' . $this->ln;
        $fileContent .= "\t" . ' * @var \Doctrine\ORM\EntityManager' . $this->ln;
        $fileContent .= "\t" . ' */' . $this->ln;
        $fileContent .= "\t" . 'private $entityManager;' . $this->ln . $this->ln;
        
        $fileContent .= "\t" . '/**' . $this->ln;
        $fileContent .= "\t" . ' * ' . $this->entityClassName . ' repository (interface between physical database and our own logic)' . $this->ln;
        $fileContent .= "\t" . ' * @var \\' . Kernel::create()::$appNameSpace . 'Repositories\\' . $this->entityClassName . 'Repository' . $this->ln;
        $fileContent .= "\t" . ' */' . $this->ln;
        $fileContent .= "\t" . 'private $repository;' . $this->ln . $this->ln;
        
        
        // Constructor
        $fileContent .= "\t" . 'public function __construct() {' . $this->ln;
        $fileContent .= "\t\t" . '$this->entityManager = EntityManager::getEntityManager()->getManager();' . $this->ln;
        $fileContent .= "\t\t" . '$this->repository = $this->entityManager->getRepository(' . $this->entityClassName . '::class);' . $this->ln;
        $fileContent .= "\t}" . $this->ln . $this->ln; // End of Constructor
        
        
        // Standard all method
        $fileContent .= "\t" . '/**' . $this->ln;
        $fileContent .= "\t" . ' * Returns all of ' . $this->entityClassName . $this->ln;
        $fileContent .= "\t" . ' * @return array' . $this->ln;
        $fileContent .= "\t" . ' */' . $this->ln;
        $fileContent .= "\t" . 'public function all(): array {' . $this->ln;
        $fileContent .= "\t\t" . 'return $this->repository->all();' . $this->ln;
        $fileContent .= "\t" . '}' . $this->ln; // End of standard all method
        
        $fileContent .= '}'; // End of Class
        
        $info[] = ['Generated service File : ' . $fileName, 'colored'];
        $info[] = [$fileContent, 'normal'];
        
        if (!$this->noWrite) {
            // Process writing
            $writeFile = $realFilePath . '/' . $fileName;
            if (!file_exists($writeFile)) {
                $info[] = ['And was written to : ', 'normal'];
                $info[] = [$realFilePath, 'colored'];
                
                $fs = fopen($writeFile, 'w+');
                fwrite($fs, $fileContent);
                fclose($fs);
            } else {
                $info[] = ['File : ', 'normal'];
                $info[] = [$fileName . ' already exists', 'colored'];
                $info[] = ['Nothing was done', 'normal'];
            }
        }
        
        return $info;
        
    }
}

