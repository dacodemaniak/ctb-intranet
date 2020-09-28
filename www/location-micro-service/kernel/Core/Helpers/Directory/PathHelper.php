<?php
namespace IDea\Core\Helpers\Directory;

final class PathHelper {
    /**
     * Return an array with relative parts to folder from a namespace
     * @param string $namespace
     * @return array
     */
    public static function relative(string $namespace): array {
        $folders = count(explode('\\', $namespace));
        $upFolders = ['/'];
        for ($i=0; $i < $folders; $i++) {
            $upFolders[] = '..';
        }
        $upFolders[] = \IDea\Kernel::$appSourceFolder;
        
        return $upFolders;
    }
}

