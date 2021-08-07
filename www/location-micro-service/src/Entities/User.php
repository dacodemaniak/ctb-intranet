<?php
namespace Ctb\Entities;

use Doctrine\ORM\Mapping as ORM;

use IDea\Core\Annotations\Api as Api;
use IDea\Core\Helpers\HashHelper\SecurePasswordHelper;

use Ctb\Repositories\UserRepository;

/**
 * @ORM\Entity(repositoryClass=UserRepository::class)
 * @ORM\Table(
 *  name="user",
 *  indexes={
 *      @ORM\Index(name="username_idx", columns={"username"}),
 *      @ORM\Index(name="email_idx", columns={"email"})
 *  }
 * )
 */
class User {

    /**
     * @ORM\Id()
     * @ORM\GeneratedValue()
     * @ORM\Column(type="integer")
     *
     * @Api(
     *  routes={
     *      "user_register",
     *      "user_account_register",
     *      "user_signin",
     *      "authorization",
     *      "user_list",
     *      "user_single",
     *      "accueillant_all",
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $id;
    
    /**
     * @ORM\Column(type="string", length=75)
     *
     * @Api(
     *  routes={
     *      "user_register",
     *      "user_account_register",
     *      "user_signin",
     *      "authorization",
     *      "user_list",
     *      "user_single",
     *      "accueillant_all",
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $username;
    
    /**
     * @ORM\Column(type="string", length=75)
     *
     * @Api(
     *  routes={
     *      "user_register",
     *      "user_account_register",
     *      "user_signin",
     *      "authorization",
     *      "user_list",
     *      "user_single",
     *      "accueillant_all",
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $email;
    
    /**
     * @ORM\Column(type="string", length=75)
     *
     * @Api(
     *  routes={
     *      "user_register",
     *      "user_account_register",
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $password;
    
    /**
     * @ORM\Column(type="string", length=10)
     *
     */
    private $salt;
    
    /**
     * @ORM\Column(type="boolean")
     * 
     * @Api(
     *  routes={
     *      "user_list",
     *      "user_signin",
     *      "authorization"
     *  },
     *  methods={"GET", "POST"}
     * )
     *
     */
    private $isAdmin;
    
    /**
     * @ORM\ManyToOne(targetEntity=Association::class)
     * @ORM\JoinColumn(nullable=true)
     *
     * @Api(
     *  routes={
     *      "user_register",
     *      "user_signin",
     *      "authorization",
     *      "user_list",
     *      "user_single"
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $association;
    
    /**
     * @ORM\OneToOne(targetEntity=Accueillant::class, mappedBy="user")
     * @ORM\JoinColumn(name="accueillant_id", nullable=true)
     * @var Accueillant
     */
    private $accueillant;
    
    public function __construct() {
        $this->isAdmin = false;
    }
    
    /**
     * @return mixed
     */
    public function getId(): ?int {
        return $this->id;
    }

    /**
     * @return string
     */
    public function getUsername(): string {
        return $this->username;
    }

    /**
     * @return string
     */
    public function getEmail(): string {
        return $this->email;
    }

    /**
     * @param string $username
     * @return User
     */
    public function setUsername($username): self {
        $this->username = $username;
        
        return $this;
    }

    /**
     * @param string $email
     */
    public function setEmail($email): self {
        $this->email = $email;
        
        return $this;
    }
    
    public function isAdmin(bool $isAdmin = null)  {
        if ($isAdmin === null) {
            return $this->isAdmin;
        }
        $this->isAdmin = $isAdmin;
        return $this;
    }
    
    public function getAssociation(): ?Association {
        return $this->association;
    }
    
    public function setAssociation(?Association $association): self {
        $this->association = $association;
        return $this;
    }
    
    public function setPassword(string $clearPassword): self {
        $passwordComponents = SecurePasswordHelper::makePassword($clearPassword);
        $this->password = $passwordComponents['password'];
        $this->salt = $passwordComponents['salt'];
        
        return $this;
    }
    
    public function getPassword(): string {
        return $this->password;
    }
    
    public function getSalt(): string {
        return $this->salt;
    }
    
    public function setAccueillant(Accueillant $accueillant): self {
        $this->accueillant = $accueillant;
        
        return $this;
    }
    
    public function getAccueillant(): ?Accueillant {
        return $this->accueillant;
    }
}

