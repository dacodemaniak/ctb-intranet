<?php
namespace IDea\Core\ORM\Fixture;

use IDea\Core\Console\Runnable;

abstract class DataFixture implements Runnable {
    /**
     * @var bool
     *  If false, no commit will be fired
     */
    protected $noCommit;
    
    /**
     * 
     * @var string
     *  Path to file to import
     */
    protected $importFilePath;
    
    protected function __construct() {
        $this->noCommit = false;
        $this->importFilePath = '';
    }
    
    /**
     * Method that process data fixture
     */
    abstract public function loadData(): array;
    /**
     * Toggle noCommit property
     * @return DataFixture
     */
    public function toggleCommitMode(): DataFixture {
        $this->noCommit = !$this->noCommit;
        return $this;
    }
    
    /**
     * Sets the import filepath
     * @param string $filename
     * @return DataFixture
     */
    public function setImportFilename(string $filename): DataFixture {
        $this->importFilePath = __DIR__ . '/../../../../var/datas/' . $filename;
        return $this;
    }
}

