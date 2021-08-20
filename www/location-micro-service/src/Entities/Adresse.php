<?php
namespace Ctb\Entities;

use Doctrine\ORM\Mapping as ORM;
use IDea\Core\Annotations\Api;
use Ctb\Repositories\AdresseRepository;

/**
 * @ORM\Entity(repositoryClass=AdresseRepository::class)
 * @ORM\Table(name="adresses")
 */
class Adresse {
    /**
     * @ORM\Id()
     * @ORM\GeneratedValue()
     * @ORM\Column(type="integer")
     *
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "association_short_list",
     *      "contact_by_association_id",
     *      "adresse_by_association_id",
     *      "contact_association_update",
     *      "adresse_association_add",
     *      "adresse_association_update",
     *      "all_poste",
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $id;
    
    /**
     * @ORM\Column(type="boolean", name="is_siege", nullable=false)
     *
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "association_short_list",
     *      "association_download",
     *      "adresse_by_association_id",
     *      "adresse_by_association_id",
     *      "adresse_association_add",
     *      "adresse_association_update",
     *      "all_poste"
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $isSiege;
    
    /**
     * @ORM\Column(type="string", length=60, nullable=true)
     *
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "association_short_list",
     *      "association_download",
     *      "adresse_by_association_id",
     *      "adresse_association_add",
     *      "adresse_association_update",
     *      "adresse_by_association_id",
     *      "all_poste"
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
     *      "association_find_byid",
     *      "association_short_list",
     *      "association_download",
     *      "adresse_by_association_id",
     *      "adresse_association_add",
     *      "adresse_association_update",
     *      "adresse_by_association_id",
     *      "all_poste"
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $adresse2;
    
    /**
     * @ORM\Column(type="string", length=5)
     *
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "association_short_list",
     *      "association_download",
     *      "adresse_by_association_id",
     *      "adresse_association_add",
     *      "adresse_association_update",
     *      "adresse_by_association_id",
     *      "all_cities",
     *      "all_poste"
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $codePostal;
    
    /**
     * @ORM\Column(type="string", length=75)
     *
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "association_short_list",
     *      "association_download",
     *      "adresse_by_association_id",
     *      "adresse_association_add",
     *      "adresse_association_update",
     *      "adresse_by_association_id",
     *      "all_cities",
     *      "all_poste"
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $ville;
    
    
    /**
     * @ORM\Column(type="string", length=150, nullable=true)
     *
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "association_download",
     *      "adresse_by_association_id",
     *      "adresse_association_add",
     *      "adresse_association_update",
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $siteWeb;
    
    /**
     * @ORM\Column(type="string", length=150, nullable=true)
     *
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "association_download",
     *      "adresse_by_association_id",
     *      "adresse_association_add",
     *      "adresse_association_update",
     *      "adresse_by_association_id",
     *      "all_poste"
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $email;
    
    /**
     * @ORM\ManyToOne(targetEntity=Association::class, inversedBy="adresses")
     * @ORM\JoinColumn(nullable=false)
     */
    private $association;
    
    public function __construct() {
        $this->isSiege = false;
    }
    
    public function getId(): ?int
    {
        return $this->id;
    }
    
    public function getIsSiege(): bool {
        return $this->isSiege;
    }
    
    public function setIsSiege(bool $isSiege): self {
        $this->isSiege = $isSiege;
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
    
    public function getSiteWeb(): ?string
    {
        return $this->siteWeb;
    }
    
    public function setSiteWeb(?string $siteWeb): self
    {
        $this->siteWeb = $siteWeb;
        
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
    
    public function getAssociation(): ?Association
    {
        return $this->association;
    }
    
    public function setAssociation(?Association $association): self
    {
        $this->association = $association;
        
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
    
}

