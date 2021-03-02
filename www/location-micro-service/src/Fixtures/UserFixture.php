<?php
namespace Ctb\Fixtures;

use IDea\Core\ORM\Fixture\DataFixture;
use IDea\Core\Config\Environment;

use Ctb\Services\UserService;
use Ctb\Entities\User;
use Ctb\Services\Dto\UserDto;

class UserFixture extends DataFixture {

    /**
     * 
     * @var \Ctb\Services\UserService
     */
    private $service;
    
    public function __construct() {
        $this->service = new UserService(new UserDto());
    }
    
    public function loadData(): array {
        new Environment();
        
        $user = new User();
        $user
            ->setEmail('contact@benevolat31.org')
            ->setUsername('Administrateur')
            ->setPassword($_ENV['SECRET'])
            ->isAdmin(true);
        $this->service->save($user);
        
        if (!$this->noCommit) {
            $this->service->commit();
            $info = ['Database was sync and user admin is created', 'colored'];
        } else {
            $info = ['--dry-run mean database was not sync', 'colored'];
        }
        
        return [
            ['User data was updated', 'colored'],
            $info
        ];
    }
}

