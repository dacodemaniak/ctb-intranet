<?php
namespace IDea\Core\Templater;

use Idea\Kernel;

class Engine {
    /**
     * Pathes to templates
     * @var string[]
     */
    private $pathes;
    
    
    public function __construct() {
        $this->pathes = [];
        
        $this->setDefaultPath();
        
    }
    
    public function render(string $templateFile, array $vars): string {
        $template = $this->locate($templateFile);
        
        if (!$template) {
            $pathes = implode(' / ', $this->pathes);
            throw new \Exception('Template with name : ' . $templateFile . ' was not found !' . "\n" . 'Looking in : ' . $pathes);   
        }
        
        // Hydrate template vars
        extract($vars, ['template' => $this]);
        
        ob_start();
        
        include($template);
        
        return ob_get_clean();
    }
    
    /**
     * Add path to path list
     * @param string $path
     * @throws \Exception
     */
    public function addPath(string $path) {
        $path = rtrim($path, '/');
        
        if (file_exists($path) && is_dir($path)) {
            $this->pathes[] = $path;
            return;
        }
        
        throw new \Exception('Path ' . $path . ' does not exist or is not writeable');
    }
    
    private function setDefaultPath() {
        $appSourcePath = Kernel::create()::$appSourceFolder;

        $this->pathes[] = '../var/templates';
    }
    
    private function locate(string $file) {
        foreach ($this->pathes as $path) {
            $fullPath = $path . '/' . $file;
            if (file_exists($fullPath)) {
                return $fullPath;
            }
        }
        return false;
    }
}

