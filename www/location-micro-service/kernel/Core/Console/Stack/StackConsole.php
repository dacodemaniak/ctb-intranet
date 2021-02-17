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
    
    /**
     * Line feed
     * @var string
     */
    private $ln = "\n";
    
    /**
     * Double line feed
     * @var string
     */
    private $dln = "\n\n";
    
    /**
     * Tabulation char
     * @var string
     */
    private $tab = "\t";
    
    /**
     * Current date
     * @var \DateTime
     */
    private $date;
    
    protected function __construct() {

        
        $this->folders = [
            'StackBuilder'
        ];
        
        parent::__construct();
        
        $this->runnableClassName = ArgsHelper::toPascalCase($_SERVER['argv'][1]) . 'Stack';
        
        // Sets entity class name and alias from Class arg
        $this->entityClassName = $this->getArg(ClassName::class);
        $this->entityAlias = ArgsHelper::toInitials(ArgsHelper::toKebabCase($this->entityClassName));
        
        $this->date = new \DateTime();
        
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
        
        $info = [];
        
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
        
        // Save method
        $fileContent .= "\t" . '/**' . $this->ln;
        $fileContent .= "\t" . ' * Insert or update an ' . $this->entityClassName . 'entity' . $this->ln;
        $fileContent .= "\t" . ' *' . $this->ln;
        $fileContent .= "\t" . ' * @param ' . $this->entityClassName . '$entity' . $this->ln;
        $fileContent .= "\t" . '*/' . $this->ln;
        $fileContent .= "\t" . 'public function save(' . $this->entityClassName . ' $entity) {' . $this->ln;
        $fileContent .= $this->tab . $this->tab . '$this->entityManager->persist($entity);' . $this->ln;
        $fileContent .= "\t" . '}' . $this->dln;
        
        
        // Commit method
        $fileContent .= $this->tab . '/**' . $this->ln;
        $fileContent .= $this->tab . ' * Commit the transaction' . $this->ln;
        $fileContent .= $this->tab . ' */' . $this->ln;
        $fileContent .= $this->tab . 'public function commit() {' . $this->ln;
        $fileContent .= $this->tab . $this->tab . '$this->entityManager->flush();' . $this->ln;
        $fileContent .= $this->tab . '}' . $this->ln;
        
        $fileContent .= '}'; // End of Class
        
        $info = [];
        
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
    
    public function makeController(string $filePath): array {
        $realFilePath = __DIR__ . '/../../../../src/' . $filePath;
        $fileName = $this->entityClassName . '.php';
        
        $fileContent = '<?php' . $this->ln;
        
        $fileContent .= 'namespace ' . Kernel::create()::$appNameSpace . 'Controllers;' . $this->dln;
        
        $fileContent .= '/**' . $this->ln;
        $fileContent .= ' * @name ' . $this->entityClassName . $this->ln;
        $fileContent .= ' * @author IDea Factory (jean-luc.a@ideafactory.fr) - ' . $this->date->format('M-Y') . $this->ln;
        $fileContent .= ' * @version 1.0.0' . $this->ln;
        $fileContent .= ' * @category Controller' . $this->ln;
        $fileContent .= ' * @abstract Handle routes for ' . $this->entityClassName . $this->ln;
        $fileContent .= ' */' . $this->dln;
        
        // Use statements
        $fileContent .= 'use ' . Kernel::create()::$coreNameSpace . 'Core\Controller\Controller;' . $this->ln;
        $fileContent .= 'use ' . Kernel::create()::$coreNameSpace . 'Core\Http\Response\Response;' . $this->ln;
        $fileContent .= 'use ' . Kernel::create()::$coreNameSpace . 'Core\Http\Response\JsonResponse;' . $this->ln;
        $fileContent .= 'use ' . Kernel::create()::$coreNameSpace . 'Core\Http\Request\Request;' . $this->ln;
        $fileContent .= 'use ' . Kernel::create()::$coreNameSpace . 'Core\Annotations\AltoRoute;' . $this->dln;
        
        $fileContent .= 'use ' . Kernel::create()::$appNameSpace . 'Services\\' . $this->entityClassName . 'Service;' . $this->dln;
        
        // Class
        $fileContent .= 'class ' . $this->entityClassName . ' extends Controller {' . $this->ln;
        
        // Instance members
        $fileContent .= $this->tab . '/**' . $this->ln;
        $fileContent .= $this->tab . ' * Service' . $this->ln;
        $fileContent .= $this->tab . ' * @var \Ctb\Services\\' . $this->entityClassName . 'Service' . $this->ln;
        $fileContent .= $this->tab . ' */' . $this->ln;
        $fileContent .= $this->tab . 'private $service;' . $this->dln;
        
        // Constructor
        $fileContent .= $this->tab . '/**' . $this->ln;
        $fileContent .= $this->tab . ' * Controller constructor' . $this->ln;
        $fileContent .= $this->tab . ' *  Inject parameter in $service attribute' . $this->ln;
        $fileContent .= $this->tab . ' * @param \\' . Kernel::create()::$appNameSpace . 'Services\\' . $this->entityClassName . 'Service $service' . $this->ln;
        $fileContent .= $this->tab . '*/' . $this->ln;
        $fileContent .= $this->tab . 'public function __construct(' . $this->entityClassName . 'Service $service) {}' . $this->dln;
        
        
        // All method
        $fileContent .= $this->tab . '/**' . $this->ln;
        $fileContent .= $this->tab . ' * @AltoRoute(' . $this->ln;
        $fileContent .= $this->tab . ' *  path="' . strtolower($this->entityClassName) . '",' . $this->ln;
        $fileContent .= $this->tab . ' *  name="all_' . strtolower($this->entityClassName) . '"' . $this->ln;
        $fileContent .= $this->tab . ' * )' . $this->ln;
        $fileContent .= $this->tab . ' * @return Response' . $this->ln;
        $fileContent .= $this->tab . ' */' . $this->ln;
        $fileContent .= $this->tab . 'public function all(): Response {' . $this->ln;
        $fileContent .= $this->tab . $this->tab . '$results = $this->service->all();' . $this->ln;
        $fileContent .= $this->tab . $this->tab . 'if ($results) {' . $this->ln;
        $fileContent .= $this->tab . $this->tab . $this->tab . 'return new JsonResponse(' . $this->ln;
        $fileContent .= $this->tab . $this->tab . $this->tab . $this->tab . '$results' . $this->ln;
        $fileContent .= $this->tab . $this->tab . $this->tab . ');' . $this->ln;
        $fileContent .= $this->tab . $this->tab  . '}' . $this->dln;
        $fileContent .= $this->tab . $this->tab . 'return new JsonResponse(' . $this->ln;
        $fileContent .= $this->tab . $this->tab . $this->tab . '[\'message\' => \'No match found\'],' . $this->ln;
        $fileContent .= $this->tab . $this->tab . $this->tab . '404' . $this->ln;
        $fileContent .= $this->tab . $this->tab . ');' . $this->ln;
        $fileContent .= $this->tab  . '}' . $this->ln;
        
        $fileContent .= '}'; // End of class
        
        // Generate infos...
        $info = [];
        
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
    
    public function makeEntity(string $filePath): array {
        $realFilePath = __DIR__ . '/../../../../src/' . $filePath;
        $fileName = $this->entityClassName . '.php';
        
        $fileContent = '<?php' . $this->ln;
        
        $fileContent .= 'namespace ' . Kernel::create()::$appNameSpace . 'Entities;' . $this->dln;
        
        $fileContent .= '/**' . $this->ln;
        $fileContent .= ' * @name ' . $this->entityClassName . $this->ln;
        $fileContent .= ' * @author IDea Factory (jean-luc.a@ideafactory.fr) - ' . $this->date->format('M-Y') . $this->ln;
        $fileContent .= ' * @version 1.0.0' . $this->ln;
        $fileContent .= ' * @category Entity' . $this->ln;
        $fileContent .= ' * @abstract Entity ' . $this->entityClassName . $this->ln;
        $fileContent .= ' */' . $this->dln;
        
        // Use statements
        $fileContent .= 'use Doctrine\ORM\Mapping as ORM;' . $this->dln;
        
        $fileContent .= 'use ' . Kernel::create()::$coreNameSpace . 'Core\Annotations\Api as Api;' . $this->dln;
        
        $fileContent .= 'use ' . Kernel::create()::$appNameSpace . 'Repositories\\' . $this->entityClassName . 'Repository;' . $this->dln;
        $fileContent .= 'use ' . Kernel::create()::$appNameSpace . 'Entities\Traits\ParametrableEntityTrait;' . $this->dln;
        
        // Entity decorator
        $fileContent .= '/**' . $this->ln;
        $fileContent .= ' * @ORM\Entity(repositoryClass=' . $this->entityClassName . 'Repository::class)' . $this->ln;
        $fileContent .= ' * @ORM\Table(name="' . ArgsHelper::toSnakeCase($this->entityClassName) . '")' . $this->ln;
        $fileContent .= ' */' . $this->ln;
        
        // Class
        $fileContent .= 'class ' . $this->entityClassName . '{' . $this->ln;
        
        // Trait
        $fileContent .= $this->tab . 'use ParametrableEntityTrait;' . $this->dln;
        
        
        // Instance members
        $fileContent .= $this->tab . '/**' . $this->ln;
        $fileContent .= $this->tab . ' * @ORM\Id()' . $this->ln;
        $fileContent .= $this->tab . ' * @ORM\GeneratedValue()' . $this->ln;
        $fileContent .= $this->tab . ' * @ORM\Column(type="integer")' . $this->ln;
        $fileContent .= $this->tab . ' *' . $this->ln;
        $fileContent .= $this->tab . ' * @Api(' . $this->ln;
        $fileContent .= $this->tab . ' *  routes={"all_' . ArgsHelper::toSnakeCase($this->entityClassName) . '"},' . $this->ln;
        $fileContent .= $this->tab . ' *  methods={"GET"}' . $this->ln;
        $fileContent .= $this->tab . ' * )' . $this->ln;
        $fileContent .= $this->tab . ' */' . $this->ln;
        $fileContent .= $this->tab . 'private $id;' . $this->dln;
        
        $fileContent .= $this->tab . 'public function __construct() {' . $this->ln;
        $fileContent .= $this->tab . $this->tab . '$this->isActive = true;' . $this->ln;
        $fileContent .= $this->tab . '}' . $this->dln;
        
        $fileContent .= $this->tab . 'public function getId(): ?int {' . $this->ln;
        $fileContent .= $this->tab . $this->tab . 'return $this->id;' . $this->ln;
        $fileContent .= $this->tab . '}' . $this->ln;
        
        $fileContent .= '}'; // End of class
        
        // Generate infos...
        $info = [];
        
        $info[] = ['Generated Entity file : ' . $fileName . $this->ln, 'colored'];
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
    
    public function makeFixture(string $filePath): array {
        $realFilePath = __DIR__ . '/../../../../src/' . $filePath;
        $fileName = $this->entityClassName . 'Fixture.php';
        
        $fileContent = '<?php' . $this->ln;
        
        $fileContent .= 'namespace ' . Kernel::create()::$appNameSpace . 'Fixtures;' . $this->dln;
        
        $fileContent .= '/**' . $this->ln;
        $fileContent .= ' * @name ' . $this->entityClassName . 'Fixture' . $this->ln;
        $fileContent .= ' * @author IDea Factory (jean-luc.a@ideafactory.fr) - ' . $this->date->format('M-Y') . $this->ln;
        $fileContent .= ' * @version 1.0.0' . $this->ln;
        $fileContent .= ' * @category Fixture' . $this->ln;
        $fileContent .= ' * @abstract Populate initial datas from ' . $this->entityClassName . $this->ln;
        $fileContent .= ' */' . $this->dln;
        
        // Use statements
        $fileContent .= 'use ' . Kernel::create()::$coreNameSpace . 'Core\ORM\Fixture\DataFixture;' . $this->dln;
        
        $fileContent .= 'use ' . Kernel::create()::$appNameSpace . 'Services\\' . $this->entityClassName . 'Service;' . $this->ln;
        $fileContent .= 'use ' . Kernel::create()::$appNameSpace . 'Entities\\' . $this->entityClassName . ';' . $this->dln;
        
        // Class
        $fileContent .= 'class ' . $this->entityClassName . 'Fixture extends DataFixture {' . $this->ln;

        // Instance members
        $fileContent .= $this->tab . '/**' . $this->ln;
        $fileContent .= $this->tab . ' * Service' . $this->ln;
        $fileContent .= $this->tab . ' * @var \Ctb\Services\\' . $this->entityClassName . 'Service' . $this->ln;
        $fileContent .= $this->tab . ' */' . $this->ln;
        $fileContent .= $this->tab . 'private $service;' . $this->dln;
        
        // Constructor
        $fileContent .= $this->tab . 'public function __construct(){' . $this->ln;
        $fileContent .= $this->tab . $this->tab . '$this->service = new ' . $this->entityClassName . 'Service();' . $this->ln;
        $fileContent .= $this->tab . '}' . $this->dln;
        
        // Loader
        $fileContent .= $this->tab . 'public function loadData(): array {' . $this->ln;
        $fileContent .= $this->tab . $this->tab . '$entity = new ' . $this->entityClassName . '();' . $this->ln;
        $fileContent .= $this->tab . $this->tab . '$entity->setCode(\'001\');' . $this->ln;
        $fileContent .= $this->tab . $this->tab . '$entity->setLibelle(\'Label goes here\');' . $this->ln;
        $fileContent .= $this->tab . $this->tab . '$this->service->save($entity);' . $this->dln;
        
        $fileContent .= $this->tab . $this->tab . 'if (!$this->noCommit) {' . $this->ln;
        $fileContent .= $this->tab . $this->tab . $this->tab . '$this->service->commit();' . $this->ln;
        $fileContent .= $this->tab . $this->tab . $this->tab . '$info = [\'Database was sync\', \'colored\'];' . $this->ln;
        $fileContent .= $this->tab . $this->tab . '} else {' . $this->ln;
        $fileContent .= $this->tab . $this->tab . $this->tab . '$info = [\'--dry-run mean database was not sync\', \'colored\'];' . $this->ln;
        $fileContent .= $this->tab . $this->tab . '}' . $this->ln;
        
        $fileContent .= $this->tab . $this->tab . 'return [' . $this->ln;
        $fileContent .= $this->tab . $this->tab . $this->tab . '[\'Datas was updated\', \'colored\'],' . $this->ln;
        $fileContent .= $this->tab . $this->tab . $this->tab . '$info' . $this->ln;
        $fileContent .= $this->tab . $this->tab . '];' . $this->ln;
        
        $fileContent .= $this->tab . '}' . $this->ln; // End of Loader
        
        
        $fileContent .= '}'; // End of class
        
        // Generate infos...
        $info = [];
        
        $info[] = ['Generated Fixture file : ' . $fileName . $this->ln, 'colored'];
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

