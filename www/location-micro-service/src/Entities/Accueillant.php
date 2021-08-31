<?php

namespace Ctb\Entities;

use Ctb\Repositories\AccueillantRepository;
use Doctrine\ORM\Mapping as ORM;
use IDea\Core\Annotations\Api;

/**
 * @ORM\Entity(repositoryClass=AccueillantRepository::class)
 * @ORM\Table(name="accueillant")
 */
class Accueillant
{
    /**
     * @ORM\Id()
     * @ORM\GeneratedValue()
     * @ORM\Column(type="integer")
     * 
     * @Api(
     *  routes={
     *      "accueillant_all",
     *      "accueillant_by_user_id",
     *      "accueillant_add",
     *      "accueillant_one",
     *      "accueillant_update",
     *      "accueillant_active",
     *      "accueillant_shortlist",
     *      "accueillant_remove",
     *      "one_benevole"
     *  },
     *  methods={"GET", "POST", "PUT", "DELETE"}
     * )
     */
    private $id;

    /**
     * @ORM\Column(type="string", length=3, unique=true)
     *
     * @Api(
     *  routes={
     *      "accueillant_all",
     *      "accueillant_by_user_id",
     *      "accueillant_add",
     *      "accueillant_one",
     *      "accueillant_update",
     *      "accueillant_active",
     *      "accueillant_shortlist",
     *      "one_benevole",
     *      "accueillant_remove",
     *  },
     *  methods={"GET", "POST", "PUT", "DELETE"}
     * )
     */
    private $code;
    
    /**
     * @ORM\Column(type="string", length=75)
     * 
     * @Api(
     *  routes={
     *      "accueillant_all",
     *      "accueillant_by_user_id",
     *      "accueillant_add",
     *      "accueillant_one",
     *      "accueillant_update",
     *      "accueillant_active",
     *      "accueillant_shortlist",
     *      "one_benevole",
     *      "accueillant_remove",
     *  },
     *  methods={"GET", "POST", "PUT", "DELETE"}
     * )
     */
    private $nom;

    /**
     * @ORM\Column(type="string", length=75, nullable=true)
     * 
     * @Api(
     *  routes={
     *      "accueillant_all",
     *      "accueillant_by_user_id",
     *      "accueillant_add",
     *      "accueillant_one",
     *      "accueillant_update",
     *      "accueillant_active",
     *      "accueillant_shortlist",
     *      "one_benevole",
     *      "accueillant_remove",
     *  },
     *  methods={"GET", "POST", "PUT", "DELETE"}
     * )
     */
    private $prenom;

    /**
     * @ORM\Column(type="string", length=150, nullable=true)
     * 
     * @Api(
     *  routes={
     *      "accueillant_all",
     *      "accueillant_by_user_id",
     *      "accueillant_add",
     *      "accueillant_one",
     *      "accueillant_update",
     *      "accueillant_remove",
     *  },
     *  methods={"GET", "POST", "PUT", "DELETE"}
     * )
     */
    private $email;

    /**
     * @ORM\Column(type="string", length=20, nullable=true)
     * 
     * @Api(
     *  routes={
     *      "accueillant_all",
     *      "accueillant_by_user_id",
     *      "accueillant_add",
     *      "accueillant_one",
     *      "accueillant_update",
     *      "accueillant_remove",
     *  },
     *  methods={"GET", "POST", "PUT", "DELETE"}
     * )
     */
    private $telephoneFixe;

    /**
     * @ORM\Column(type="string", length=20, nullable=true)
     * 
     * @Api(
     *  routes={
     *      "accueillant_all",
     *      "accueillant_by_user_id",
     *      "accueillant_add",
     *      "accueillant_one",
     *      "accueillant_update",
     *      "accueillant_remove",
     *  },
     *  methods={"GET", "POST", "PUT", "DELETE"}
     * )
     */
    private $telephoneMobile;


    /**
     * @ORM\Column(type="string", length=60, nullable=true)
     *
     * @Api(
     *  routes={
     *      "accueillant_all",
     *      "accueillant_by_user_id",
     *      "accueillant_add",
     *      "accueillant_one",
     *      "accueillant_update"
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $adresse1;
    
    /**
     * @ORM\Column(type="string", length=60, nullable=true)
     *
     * @Api(
     *  routes={
     *      "accueillant_all",
     *      "accueillant_by_user_id",
     *      "accueillant_add",
     *      "accueillant_one",
     *      "accueillant_update"
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $adresse2;
    
    /**
     * @ORM\Column(name="code_postal", type="string", length=5, nullable=false)
     *
     * @Api(
     *  routes={
     *      "accueillant_all",
     *      "accueillant_by_user_id",
     *      "accueillant_add",
     *      "accueillant_one",
     *      "accueillant_update"
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $codePostal;
    
    /**
     * @ORM\Column(type="string", length=60, nullable=false)
     *
     * @Api(
     *  routes={
     *      "accueillant_all",
     *      "accueillant_by_user_id",
     *      "accueillant_add",
     *      "accueillant_one",
     *      "accueillant_update"
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $ville;
    
    /**
     * @ORM\Column(type="string", length=128, nullable=true)
     *
     * @Api(
     *  routes={
     *      "accueillant_all",
     *      "accueillant_by_user_id",
     *      "accueillant_add",
     *      "accueillant_one",
     *      "accueillant_update"
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $occupation;
    
    /**
     * @ORM\Column(name="is_stagiaire", type="boolean", nullable=false)
     *
     * @Api(
     *  routes={
     *      "accueillant_all",
     *      "accueillant_by_user_id",
     *      "accueillant_add",
     *      "accueillant_one",
     *      "accueillant_update"
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $isStagiaire;

    /**
     * @ORM\Column(name="is_active", type="boolean", nullable=false)
     *
     * @Api(
     *  routes={
     *      "accueillant_all",
     *      "accueillant_by_user_id",
     *      "accueillant_add",
     *      "accueillant_one",
     *      "accueillant_update",
     *      "accueillant_active",
     *      "accueillant_shortlist",
     *      "accueillant_remove",
     *  },
     *  methods={"GET", "POST", "PUT", "DELETE"}
     * )
     */
    private $isActive;
    
    /**
     * @ORM\Column(type="date", nullable=false)
     *
     * @Api(
     *  routes={
     *      "accueillant_all",
     *      "accueillant_by_user_id",
     *      "accueillant_add",
     *      "accueillant_one",
     *      "accueillant_update",
     *      "accueillant_remove",
     *  },
     *  methods={"GET", "POST", "PUT", "DELETE"}
     * )
     */
    private $entree;
    
    /**
     * @ORM\Column(type="date", nullable=true)
     *
     * @Api(
     *  routes={
     *      "accueillant_all",
     *      "accueillant_by_user_id",
     *      "accueillant_add",
     *      "accueillant_one",
     *      "accueillant_update"
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $sortie;

    /**
     * @ORM\OneToOne(targetEntity="User", inversedBy="accueillant")
     * @ORM\JoinColumn(name="user_id", referencedColumnName="id", nullable=true)
     * 
     * @Api(
     *  routes={
     *      "accueillant_all",
     *      "accueillant_by_user_id",
     *      "accueillant_add",
     *      "accueillant_one",
     *      "accueillant_update"
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     * @var User
     */
    private $user;

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getCode(): ?string {
        return $this->code;    
    }
    
    public function setCode(string $code): self {
        $this->code = $code;
        return $this;
    }
    
    public function getNom(): ?string
    {
        return $this->nom;
    }

    public function setNom(string $nom): self
    {
        $this->nom = $nom;

        return $this;
    }

    public function getPrenom(): ?string
    {
        return $this->prenom;
    }

    public function setPrenom(?string $prenom): self
    {
        $this->prenom = $prenom;

        return $this;
    }

    public function getEmail(): ?string
    {
        return $this->email;
    }

    public function setEmail(?string $email): self
    {
        $this->email = $email;

        return $this;
    }

    public function getTelephoneFixe(): ?string
    {
        return $this->telephoneFixe;
    }

    public function setTelephoneFixe(?string $telephoneFixe): self
    {
        $this->telephoneFixe = $telephoneFixe;

        return $this;
    }

    public function getTelephoneMobile(): ?string
    {
        return $this->telephoneMobile;
    }

    public function setTelephoneMobile(?string $telephoneMobile): self
    {
        $this->telephoneMobile = $telephoneMobile;

        return $this;
    }

    public function getAdresse1(): ?string
    {
        return $this->adresse1;
    }
    
    public function setAdresse1(?string $adresse1): self
    {
        $this->adresse1 = $adresse1;
        
        return $this;
    }
    
    public function getAdresse2(): ?string
    {
        return $this->adresse2;
    }
    
    public function setAdresse2(?string $adresse2): self
    {
        $this->adresse2 = $adresse2;
        
        return $this;
    }
    
    public function getCodePostal(): ?string
    {
        return $this->codePostal;
    }
    
    public function setCodePostal(string $codePostal): self
    {
        $this->codePostal = $codePostal;
        
        return $this;
    }
    
    public function getVille(): ?string
    {
        return $this->ville;
    }
    
    public function setVille(string $ville): self
    {
        $this->ville = $ville;
        
        return $this;
    }
    
    public function getEntree(): ?\DateTimeInterface
    {
        return $this->entree;
    }
    
    public function setEntree(\DateTimeInterface $date): self
    {
        $this->entree = $date;
        
        return $this;
    }
    
    public function getSortie(): ?\DateTimeInterface
    {
        return $this->sortie;
    }
    
    public function setSortie(?\DateTimeInterface $date): self
    {
        $this->sortie = $date;
        
        return $this;
    }
    
    public function getIsActive(): ?bool
    {
        return $this->isActive;
    }
    
    public function setIsActive(bool $isActive): self
    {
        $this->isActive = $isActive;
        
        return $this;
    }
    
    public function getIsStagiaire(): ?bool
    {
        return $this->isStagiaire;
    }
    
    public function setIsStagiaire(bool $is): self
    {
        $this->isStagiaire = $is;
        
        return $this;
    }
    
    public function getOccupation(): ?string
    {
        return $this->occupation;
    }
    
    public function setOccupation(string $occupation): self
    {
        $this->occupation = $occupation;
        
        return $this;
    }
    
    public function setUser(?User $user): self {
        $this->user = $user;
        return $this;
    }
    
    public function getUser(): ?User {
        return $this->user;
    }
    
}
