<?php
namespace IDea\Core\Helpers\HashHelper;

final class Enigma {
    /**
     * Current alaphabet chars, digits and special chars
     * @var array
     */
    private static $alphabet = [
        'A','B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z',
        'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z',
        '1', '2', '3', '4', '5', '6', '7', '8', '9', '0',
        'à', 'â', 'ä', 'é', 'è', 'ê', 'ë', 'î', 'ï', 'ù', 'û', 'ü', 'ç',
        '(', ')', '!', '.', '-', '_', '*', '/', '=', '?', '"', '\'', '&', '@', '#', '.', ',', ';', ':', '\\', '<', '>', '$', '^'
    ];
    
    /**
     * Enigma key determines crypt machine how many Rotation from string
     * @var string
     */
    private static $enigmaKey = 'Dejà';
    
    public static function setEnigmaKey(string $key) {
        self::$enigmaKey = $key;    
    }
    
    public static function crypt(string $source): string {
        $offset = self::initSwtichMachine();
        //echo 'Offset : ' . $offset . "\n";
        $cryptArray = [];
        for ($i = 0; $i < strlen($source); $i++) {
            $position = array_search($source[$i], self::$alphabet);
            //echo 'Crypting position of : ' . $source[$i] . ' : ' . $position . "\n";
            if ($position + $offset > count(self::$alphabet)) {
                $position = $position + $offset - count(self::$alphabet);
            } else {
                $position = $position + $offset;
            }
            //echo 'Crypt ' . $source[$i] . ' to position : ' . $position . ' : ' . self::$alphabet[$position] . "\n";
            $cryptArray[] = self::$alphabet[$position];
        }
        return join('', $cryptArray);
    }
    
    public static function decrypt(string $crypted): string {
        $offset = self::initSwtichMachine();

        $decryptArray = [];
        for ($i = 0; $i < strlen($crypted); $i++) {
            $position = array_search($crypted[$i], self::$alphabet);
           
            if ($position - $offset < 0) {
                $position = count(self::$alphabet) + $position - $offset;
            } else {
                $position = count(self::$alphabet) - $offset + ($position - count(self::$alphabet));
            }
            
            $decryptArray[] = self::$alphabet[$position];
        }
        
        return join('', $decryptArray);
    }
    
    private static function initSwtichMachine(): int {
        $positions = [];
        for ($i=0; $i < strlen(self::$enigmaKey); $i++) {
           $positions[] = array_search(self::$enigmaKey[$i], self::$alphabet); 
        }
        
        return array_sum($positions);
    }
    
    
}

