<?php

namespace Ctb\Entities;

use Ctb\Repositories\ContactRepository;
use Doctrine\ORM\Mapping as ORM;
use IDea\Core\Annotations\Api;

/**
 * @ORM\Entity(repositoryClass=ContactRepository::class)
 * @ORM\Table(name="contacts")
 */
class Contact
{
    /**
     * @ORM\Id()
     * @ORM\GeneratedValue()
     * @ORM\Column(type="integer")
     * 
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "contact_by_association_id",
     *      "contact_association_update",
     *      "all_poste"
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $id;

    /**
     * @ORM\Column(type="string", length=75)
     * 
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "contact_by_association_id",
     *      "contact_association_update",
     *      "all_poste"
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $nom;

    /**
     * @ORM\Column(type="string", length=75, nullable=true)
     * 
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "contact_by_association_id",
     *      "contact_association_update",
     *      "all_poste"
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $prenom;

    /**
     * @ORM\Column(type="string", length=150, nullable=true)
     * 
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "contact_by_association_id",
     *      "contact_association_update",
     *      "all_poste"
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $email;

    /**
     * @ORM\Column(type="string", length=20, nullable=true)
     * 
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "contact_by_association_id",
     *      "contact_association_update",
     *      "all_poste"
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $telephoneFixe;

    /**
     * @ORM\Column(type="string", length=20, nullable=true)
     * 
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "contact_by_association_id",
     *      "contact_association_update",
     *      "all_poste"
     *   },
     *  methods={"GET", "POST"}
     * )
     */
    private $telephoneMobile;

    /**
     * @ORM\Column(type="string", length=60, nullable=true)
     * 
     * @Api(
     *  routes={"association_find_byid", "contact_by_association_id", "contact_association_update"},
     *  methods={"GET", "POST"}
     * )
     */
    private $adresse1;

    /**
     * @ORM\Column(type="string", length=60, nullable=true)
     * 
     * @Api(
     *  routes={"association_find_byid", "contact_by_association_id", "contact_association_update"},
     *  methods={"GET", "POST"}
     * )
     */
    private $adresse2;

    /**
     * @ORM\Column(type="string", length=150, nullable=true)
     * 
     * @Api(
     *  routes={"association_find_byid", "contact_by_association_id", "contact_association_update"},
     *  methods={"GET", "POST"}
     * )
     */
    private $siteWeb;

    /**
     * @ORM\ManyToOne(targetEntity=Association::class, inversedBy="contacts")
     * @ORM\JoinColumn(nullable=false)
     */
    private $association;

    /**
     * @ORM\Column(type="string", length=5)
     * 
     * @Api(
     *  routes={"association_find_byid", "contact_by_association_id", "contact_association_update"},
     *  methods={"GET", "POST"}
     * )
     */
    private $codePostal;
    
    /**
     * @ORM\Column(type="string", length=75)
     * 
     * @Api(
     *  routes={"association_find_byid", "contact_by_association_id", "contact_association_update"},
     *  methods={"GET", "POST"}
     * )
     */
    private $ville;

    public function getId(): ?int
    {
        return $this->id;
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

    public function getSiteWeb(): ?string
    {
        return $this->siteWeb;
    }

    public function setSiteWeb(?string $siteWeb): self
    {
        $this->siteWeb = $siteWeb;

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
