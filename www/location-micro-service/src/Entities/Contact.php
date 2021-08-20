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
     *      "contact_association_add",
     *      "all_poste"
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
     *      "association_find_byid",
     *      "association_download",
     *      "contact_by_association_id",
     *      "contact_association_update",
     *      "contact_association_add",
     *      "all_poste"
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $nom;

    /**
     * @ORM\Column(type="string", length=75, nullable=true)
     * 
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "association_download",
     *      "contact_by_association_id",
     *      "contact_association_update",
     *      "contact_association_add",
     *      "all_poste"
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $prenom;

    /**
     * @ORM\Column(type="string", length=150, nullable=true)
     * 
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "association_download",
     *      "contact_by_association_id",
     *      "contact_association_update",
     *      "contact_association_add",
     *      "all_poste"
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $email;

    /**
     * @ORM\Column(type="string", length=20, nullable=true)
     * 
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "association_download",
     *      "contact_by_association_id",
     *      "contact_association_update",
     *      "contact_association_add",
     *      "all_poste"
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $telephoneFixe;

    /**
     * @ORM\Column(type="string", length=20, nullable=true)
     * 
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "association_download",
     *      "contact_by_association_id",
     *      "contact_association_update",
     *      "contact_association_add",
     *      "all_poste"
     *   },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $telephoneMobile;


    /**
     * @ORM\ManyToOne(targetEntity=Association::class, inversedBy="contacts")
     * @ORM\JoinColumn(nullable=false)
     */
    private $association;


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

    public function getAssociation(): ?Association
    {
        return $this->association;
    }
    
    public function setAssociation(?Association $association): self
    {
        $this->association = $association;
        
        return $this;
    }
}
