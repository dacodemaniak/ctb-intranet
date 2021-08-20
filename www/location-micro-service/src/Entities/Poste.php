<?php

namespace Ctb\Entities;


use Ctb\Repositories\PosteRepository;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\ORM\Mapping as ORM;
use IDea\Core\Annotations\Api as Api;
use Doctrine\ORM\PersistentCollection;

/**
 * @ORM\Entity(repositoryClass=PosteRepository::class)
 * @ORM\Table(name="postes")
 */
class Poste
{
    /**
     * @ORM\Id()
     * @ORM\GeneratedValue()
     * @ORM\Column(type="integer")
     * 
     * @Api(
     *  routes={
     *      "poste_list",
     *      "poste_add",
     *      "poste_update",
     *      "poste_association_list",
     *      "all_poste",
     *      "one_poste",
     *      "one_benevole",
     *      "all_orientation",
     *      "association_short_list"
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $id;

    /**
     * @ORM\Column(type="text")
     * 
     * @Api(
     *  routes={
     *      "poste_list",
     *      "poste_add",
     *      "poste_update",
     *      "poste_association_list",
     *      "all_poste",
     *      "one_poste",
     *      "one_benevole",
     *      "all_orientation",
     *      "association_download",
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $description;

    /**
     * @ORM\Column(type="boolean")
     * 
     * @Api(
     *  routes={
     *      "all_poste",
     *      "one_poste",
     *      "one_benevole",
     *      "association_download",
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $contactPublic;

    /**
     * @ORM\Column(type="smallint")
     * 
     * @Api(
     *  routes={
     *      "all_poste",
     *      "one_poste",
     *      "one_benevole",
     *      "association_download",
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $sexe;

    /**
     * @ORM\Column(type="boolean")
     * 
     * @Api(
     *  routes={
     *      "all_poste",
     *      "one_poste",
     *      "one_benevole",
     *      "association_download",
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $competenceProSouhaitee;

    /**
     * @ORM\Column(type="boolean")
     * 
     * @Api(
     *  routes={
     *      "all_poste",
     *      "one_poste",
     *      "one_benevole",
     *      "association_download",
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $permisConduire;

    /**
     * @ORM\Column(type="smallint")
     * 
     * @Api(
     *  routes={
     *      "all_poste",
     *      "one_poste",
     *      "one_benevole",
     *      "association_download",
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $typePermis;

    /**
     * @ORM\Column(type="smallint")
     * 
     * @Api(
     *  routes={
     *      "poste_list",
     *      "poste_add",
     *      "poste_update",
     *      "all_poste",
     *      "one_poste",
     *      "one_benevole",
     *      "association_download",
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $nbPoste;

    /**
     * @ORM\Column(type="boolean")
     * 
     * @Api(
     *  routes={
     *      "all_poste",
     *      "one_poste",
     *      "one_benevole",
     *      "association_download",
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $formationAssuree;

    /**
     * @ORM\Column(type="boolean")
     * 
     * @Api(
     *  routes={
     *      "all_poste",
     *      "one_poste",
     *      "one_benevole",
     *      "association_download",
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $vehiculePersonnel;

    /**
     * @ORM\Column(type="boolean")
     * 
     * @Api(
     *  routes={
     *      "all_poste",
     *      "one_poste",
     *      "one_benevole",
     *      "association_download",
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $fraisRembourses;

    /**
     * @ORM\Column(type="text", nullable=true)
     * 
     * @Api(
     *  routes={
     *      "poste_list",
     *      "poste_add",
     *      "poste_update",
     *      "all_poste",
     *      "one_poste",
     *      "one_benevole",
     *      "association_download",
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $planning;

    /**
     * @ORM\Column(type="text", nullable=true)
     * 
     * @Api(
     *  routes={
     *      "poste_list",
     *      "poste_add",
     *      "poste_update",
     *      "all_poste",
     *      "one_poste",
     *      "one_benevole",
     *      "association_download",
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $accesTransport;

    /**
     * @ORM\Column(type="date")
     * 
     * @Api(
     *  routes={
     *      "poste_list",
     *      "poste_add",
     *      "poste_update",
     *      "poste_association_list",
     *      "one_benevole",
     *      "association_download",
     *      },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $dateCreation;

    /**
     * @ORM\Column(type="boolean")
     * 
     * @Api(
     *  routes={
     *      "poste_list",
     *      "poste_add",
     *      "poste_update",
     *      "poste_association_list",
     *      "all_poste",
     *      "one_poste",
     *      "one_benevole",
     *      "association_download",
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $isActive;

    /**
     * @ORM\ManyToOne(targetEntity=Association::class, inversedBy="postes")
     * @ORM\JoinColumn(nullable=false)
     * 
     * @Api(
     *  routes={
     *      "all_poste",
     *      "one_poste",
     *      "one_benevole",
     *      "all_orientation",
     *      "affected_type_poste",
     *  },
     *  methods={"GET"}
     * )
     */
    private $association;

    /**
     * @ORM\ManyToOne(targetEntity=ModeBenevolat::class, inversedBy="postes")
     * @ORM\JoinColumn(nullable=false)
     * 
     * @Api(
     *  routes={
     *      "poste_list",
     *      "poste_add",
     *      "poste_update",
     *      "poste_association_list",
     *      "all_poste",
     *      "one_poste",
     *      "one_benevole",
     *      "association_download",
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $mode;

    /**
     * @ORM\ManyToOne(targetEntity=TypePoste::class, inversedBy="postes")
     * @ORM\JoinColumn(nullable=false)
     * 
     * @Api(
     *  routes={
     *      "poste_list",
     *      "poste_add", 
     *      "poste_update", 
     *      "poste_association_list",
     *      "all_poste",
     *      "one_poste",
     *      "one_benevole",
     *      "association_short_list",
     *      "association_download",
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $type;

    /**
     * @ORM\ManyToMany(targetEntity=TrancheAge::class, inversedBy="postes")
     * 
     * @Api(
     *  routes={
     *      "all_poste",
     *      "one_poste",
     *      "one_benevole",
     *      "association_download",
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $tranches;

    /**
     * @ORM\ManyToMany(targetEntity=TypePublic::class, inversedBy="postes")
     * 
     * @Api(
     *  routes={
     *      "all_poste",
     *      "one_poste",
     *      "one_benevole",
     *      "association_download",
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $publics;

    public function __construct()
    {
        $this->tranches = new ArrayCollection();
        $this->publics = new ArrayCollection();
    }

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getDescription(): ?string
    {
        return $this->description;
    }

    public function setDescription(string $description): self
    {
        $this->description = $description;

        return $this;
    }

    public function getContactPublic(): ?bool
    {
        return $this->contactPublic;
    }

    public function setContactPublic(bool $contactPublic): self
    {
        $this->contactPublic = $contactPublic;

        return $this;
    }

    public function getSexe(): ?int
    {
        return $this->sexe;
    }

    public function setSexe(int $sexe): self
    {
        $this->sexe = $sexe;

        return $this;
    }

    public function getCompetenceProSouhaitee(): ?bool
    {
        return $this->competenceProSouhaitee;
    }

    public function setCompetenceProSouhaitee(bool $competenceProSouhaitee): self
    {
        $this->competenceProSouhaitee = $competenceProSouhaitee;

        return $this;
    }

    public function getPermisConduire(): ?bool
    {
        return $this->permisConduire;
    }

    public function setPermisConduire(bool $permisConduire): self
    {
        $this->permisConduire = $permisConduire;

        return $this;
    }

    public function getTypePermis(): ?int
    {
        return $this->typePermis;
    }

    public function setTypePermis(int $typePermis): self
    {
        $this->typePermis = $typePermis;

        return $this;
    }

    public function getNbPoste(): ?int
    {
        return $this->nbPoste;
    }

    public function setNbPoste(int $nbPoste): self
    {
        $this->nbPoste = $nbPoste;

        return $this;
    }

    public function getFormationAssuree(): ?bool
    {
        return $this->formationAssuree;
    }

    public function setFormationAssuree(bool $formationAssuree): self
    {
        $this->formationAssuree = $formationAssuree;

        return $this;
    }

    public function getVehiculePersonnel(): ?bool
    {
        return $this->vehiculePersonnel;
    }

    public function setVehiculePersonnel(bool $vehiculePersonnel): self
    {
        $this->vehiculePersonnel = $vehiculePersonnel;

        return $this;
    }

    public function getFraisRembourses(): ?bool
    {
        return $this->fraisRembourses;
    }

    public function setFraisRembourses(bool $fraisRembourses): self
    {
        $this->fraisRembourses = $fraisRembourses;

        return $this;
    }

    public function getPlanning(): ?string
    {
        return $this->planning;
    }

    public function setPlanning(string $planning): self
    {
        $this->planning = $planning;

        return $this;
    }

    public function getAccesTransport(): ?string
    {
        return $this->accesTransport;
    }

    public function setAccesTransport(?string $acces_transport): self
    {
        $this->accesTransport = $acces_transport;

        return $this;
    }

    public function getDateCreation(): ?\DateTimeInterface
    {
        return $this->dateCreation;
    }

    public function setDateCreation(\DateTimeInterface $dateCreation): self
    {
        $this->dateCreation = $dateCreation;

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

    public function getAssociation(): ?Association
    {
        return $this->association;
    }

    public function setAssociation(?Association $association): self
    {
        $this->association = $association;

        return $this;
    }

    /**
     * @return Collection|ModeBenevolat[]
     */
    public function getMode(): ModeBenevolat
    {
        return $this->mode;
    }

    public function setMode(ModeBenevolat $mode): self
    {
        $this->mode = $mode;
        return $this;
    }

    

    public function getType(): ?TypePoste
    {
        return $this->type;
    }

    public function setType(?TypePoste $type): self
    {
        $this->type = $type;

        return $this;
    }

    /**
     * @return Collection|TrancheAge[]
     */
    public function getTranches(): Collection
    {
        return $this->tranches;
    }

    public function addTranch(TrancheAge $tranch): self
    {
        if (!$this->tranches->contains($tranch)) {
            $this->tranches[] = $tranch;
        }

        return $this;
    }

    public function removeTranch(TrancheAge $tranch): self
    {
        if ($this->tranches->contains($tranch)) {
            $this->tranches->removeElement($tranch);
        }

        return $this;
    }

    public function resetTranches(): self {
        foreach ($this->tranches as $trancheAge) {
            $this->removeTranch($trancheAge);
        }
        return $this;
    }
    
    /**
     * @return Collection|TypePublic[]
     */
    public function getPublics(): Collection
    {
        return $this->publics;
    }

    public function addPublic(TypePublic $public): self
    {
        if (!$this->publics->contains($public)) {
            $this->publics[] = $public;
        }

        return $this;
    }

    public function removePublic(TypePublic $public): self
    {
        if ($this->publics->contains($public)) {
            $this->publics->removeElement($public);
        }

        return $this;
    }
    
    public function resetTypesPublic(): self {
        foreach ($this->publics as $public) {
            $this->removePublic($public);
        }
        return $this;
    }
}
