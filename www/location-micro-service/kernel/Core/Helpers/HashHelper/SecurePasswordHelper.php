<?php
namespace IDea\Core\Helpers\HashHelper;

final class SecurePasswordHelper {
    /**
     * BCrypt hash options
     * @var array
     */
    private static $hashOptions = [
        'cost' => 10,
    ];
    
    /**
     * Salt to use before and after 
     * @var string
     */
    private static $salt;
    
    public static function makePassword(string $password): array {
        self::generateSalt();
        
        return [
            'salt' => self::$salt,
            'password' => password_hash(self::$salt.$password.self::$salt, PASSWORD_DEFAULT, self::$hashOptions)
        ];
    }
    
    public static function isValidPassword(string $fullPassword, string $hashPassword): bool {
        
        return password_verify($fullPassword, $hashPassword);
    }
    
    private static function generateSalt() {
        self::$salt = bin2hex(random_bytes(5));
    }
}

