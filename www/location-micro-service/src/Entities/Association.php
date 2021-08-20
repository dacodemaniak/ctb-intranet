<?php

namespace Ctb\Entities;

use Ctb\Repositories\AssociationRepository;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\ORM\Mapping as ORM;
use IDea\Core\Annotations\Api as Api;

/**
 * @ORM\Entity(repositoryClass=AssociationRepository::class)
 * @ORM\Table(name="associations")
 */
class Association
{
    /**
     * @ORM\Id()
     * @ORM\GeneratedValue()
     * @ORM\Column(type="integer")
     * 
     * @Api(
     *  routes={
     *      "association_short_list",
     *      "association_list",
     *      "association_find_byid",
     *      "association_add",
     *      "association_update",
     *      "association_by_keyword",
     *      "association_download",
     *      "keyword_associations",
     *      "all_poste",
     *      "one_poste",
     *      "user_register",
     *      "user_list",
     *      "user_signin",
     *      "authorization",
     *      "one_benevole",
     *      "all_orientation"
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
     *      "association_short_list",
     *      "association_list",
     *      "association_find_byid",
     *      "association_add",
     *      "association_update",
     *      "association_by_keyword",
     *      "association_download",
     *      "keyword_associations",
     *      "all_poste",
     *      "one_poste",
     *      "user_register",
     *      "user_list",
     *      "user_signin",
     *      "authorization",
     *      "one_benevole",
     *      "all_orientation"
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $nom;

    /**
     * @ORM\Column(type="string", length=25, nullable=true)
     * 
     * @Api(
     *  routes={
     *      "association_short_list",
     *      "association_list",
     *      "association_find_byid",
     *      "association_add",
     *      "association_update",
     *      "association_by_keyword",
     *      "association_download",
     *      "keyword_associations",
     *      "all_poste",
     *      "one_poste",
     *      "user_register",
     *      "user_list",
     *      "user_signin",
     *      "authorization",
     *      "one_benevole",
     *      "all_orientation"
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $sigle;

    /**
     * @ORM\Column(type="integer")
     * 
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "association_download",
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $nbSalarie;

    /**
     * @ORM\Column(type="integer")
     * 
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "association_download",
     *      "all_poste"
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $nbBenevoles;

    /**
     * @ORM\Column(type="boolean")
     * 
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "association_download",
     *      "all_poste"
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $cotisationBenevoleDemandee;

    /**
     * @ORM\Column(type="float", nullable=true)
     * 
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "association_download",
     *      "all_poste"
     * },
     *  methods={"GET", "POST"}
     * )
     */
    private $montantCotisationBenevole;

    /**
     * @ORM\Column(type="smallint")
     * 
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "association_download",
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $cotisationCTB;

    /**
     * @ORM\Column(type="text", nullable=true)
     * 
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "association_download",
     *      "all_poste"
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $objet;

    /**
     * @ORM\Column(type="boolean")
     * 
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "association_download",
     *      "all_poste"
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $accepteStagiaire;

    /**
     * @ORM\Column(type="boolean")
     * 
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "association_download",
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $participationForumAssociation;

    /**
     * @ORM\Column(type="boolean")
     * 
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "association_download",
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $associationPartenaire;

    /**
     * @ORM\Column(type="date")
     * 
     * @Api(
     *  routes={
     *      "association_short_list",
     *      "association_list",
     *      "association_add",
     *      "association_update",
     *      "association_by_keyword",
     *      "association_download",
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $dateCreation;

    /**
     * @ORM\Column(type="boolean")
     * 
     * @Api(
     *  routes={
     *      "association_short_list",
     *      "association_list",
     *      "association_find_byid",
     *      "association_by_keyword",
     *      "association_download",
     *      "all_poste"
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $isActive;

    /**
     * @ORM\Column(type="date", nullable=true)
     * 
     * @Api(
     *  routes={
     *      "association_download",
     *  },
     *  methods={"POST"}
     * )
     */
    private $dateArchivage;


    /**
     * @ORM\Column(type="string", length=20, nullable=true)
     * 
     * @Api(
     *  routes={
     *      "association_short_list",
     *      "association_list",
     *      "association_find_byid",
     *      "association_add",
     *      "association_update",
     *      "association_by_keyword",
     *      "association_download",
     *      "all_poste",
     *      "user_register",
     *      "user_list",
     *      "user_signin",
     *      "authorization"
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $telephone;
    
    /**
     * @ORM\Column(type="string", length=150, nullable=true)
     * 
     * @Api(
     *  routes={
     *      "association_short_list",
     *      "association_list",
     *      "association_find_byid",
     *      "association_add",
     *      "association_update",
     *      "association_by_keyword",
     *      "association_download",
     *      "all_poste",
     *      "user_register",
     *      "user_list",
     *      "user_signin",
     *      "authorization"
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $email;
    
    /**
     * @ORM\Column(type="string", length=150, nullable=true)
     * 
     * @Api(
     *  routes={
     *      "association_short_list",
     *      "association_list",
     *      "association_find_byid",
     *      "association_add",
     *      "association_update",
     *      "association_by_keyword",
     *      "association_download",
     *      "all_poste",
     *      "user_register",
     *      "user_list",
     *      "user_signin",
     *      "authorization"
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $web;
    
    /**
     * @ORM\OneToMany(targetEntity=Contact::class, mappedBy="association")
     * 
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "association_download",
     *      "all_poste"
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $contacts;

    /**
     * @ORM\OneToMany(targetEntity=Adresse::class, mappedBy="association")
     *
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "association_short_list",
     *      "association_download",
     *      "all_poste"
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $adresses;
    
    /**
     * @ORM\OneToMany(targetEntity=Poste::class, mappedBy="association")
     * 
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "association_short_list",
     *      "association_download",
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $postes;

    /**
     * @ORM\ManyToMany(targetEntity=MotsCles::class, inversedBy="associations")
     * 
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "all_poste",
     *      "association/list",
     *      "association_short_list",
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $motsCles;

    /**
     * @ORM\ManyToOne(targetEntity=Domaine::class, inversedBy="associations")
     * @ORM\JoinColumn(nullable=false)
     * 
     * @Api(
     *  routes={
     *      "association_short_list",
     *      "association_list",
     *      "association_find_byid",
     *      "association_add",
     *      "association_by_keyword",
     *      "association_download",
     *      "all_poste"
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $domaine;

    /**
     * @ORM\OneToMany(targetEntity=CotisationAssociation::class, mappedBy="association")
     * 
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "association_download",
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $cotisations;

    public function __construct()
    {
        $this->contacts = new ArrayCollection();
        $this->postes = new ArrayCollection();
        $this->motsCles = new ArrayCollection();
        $this->cotisations = new ArrayCollection();
        $this->contacts = new ArrayCollection();
        $this->adresses = new ArrayCollection();
    }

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

    public function getSigle(): ?string
    {
        return $this->sigle;
    }

    public function setSigle(?string $sigle): self
    {
        $this->sigle = $sigle;

        return $this;
    }

    public function getNbSalarie(): ?int
    {
        return $this->nbSalarie;
    }

    public function setNbSalarie(int $nbSalarie): self
    {
        $this->nbSalarie = $nbSalarie;

        return $this;
    }

    public function getNbBenevoles(): ?int
    {
        return $this->nbBenevoles;
    }

    public function setNbBenevoles(int $nbBenevoles): self
    {
        $this->nbBenevoles = $nbBenevoles;

        return $this;
    }

    public function getCotisationBenevoleDemandee(): ?bool
    {
        return $this->cotisationBenevoleDemandee;
    }

    public function setCotisationBenevoleDemandee(?bool $cotisationBenevoleDemandee): self
    {
        $this->cotisationBenevoleDemandee = $cotisationBenevoleDemandee ? $cotisationBenevoleDemandee : false;

        return $this;
    }

    public function getMontantCotisationBenevole(): ?float
    {
        return $this->montantCotisationBenevole;
    }

    public function setMontantCotisationBenevole(?float $montantCotisationBenevole): self
    {
        $this->montantCotisationBenevole = $montantCotisationBenevole;

        return $this;
    }

    public function getCotisationCTB(): ?int
    {
        return $this->cotisationCTB;
    }

    public function setCotisationCTB(int $cotisationCTB): self
    {
        $this->cotisationCTB = $cotisationCTB;

        return $this;
    }

    public function getObjet(): ?string
    {
        return $this->objet;
    }

    public function setObjet(?string $objet): self
    {
        $this->objet = $objet;

        return $this;
    }

    public function getAccepteStagiaire(): ?bool
    {
        return $this->accepteStagiaire;
    }

    public function setAccepteStagiaire(?bool $accepteStagiaire): self
    {
        $this->accepteStagiaire = $accepteStagiaire ? $accepteStagiaire : 0;

        return $this;
    }

    public function getParticipationForumAssociation(): ?bool
    {
        return $this->participationForumAssociation;
    }

    public function setParticipationForumAssociation(bool $participationForumAssociation): self
    {
        $this->participationForumAssociation = $participationForumAssociation;

        return $this;
    }

    public function getAssociationPartenaire(): ?bool
    {
        return $this->associationPartenaire;
    }

    public function setAssociationPartenaire(bool $associationPartenaire): self
    {
        $this->associationPartenaire = $associationPartenaire;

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

    public function getDateArchivage(): ?\DateTimeInterface
    {
        return $this->dateArchivage;
    }

    public function setDateArchivage(?\DateTimeInterface $dateArchivage): self
    {
        $this->dateArchivage = $dateArchivage;

        return $this;
    }

    public function getPassword(): ?string
    {
        return $this->password;
    }

    public function setPassword(?string $password): self
    {
        $this->password = $password;

        return $this;
    }

    public function setTelephone(?string $telephone): self {
        $this->telephone = $telephone;
        return $this;
    }
    
    public function getTelephone(): ?string {
        return $this->telephone;
    }
    
    public function setEmail(?string $email): self {
        $this->email = $email;
        return $this;
    }
    
    public function getEmail(): ?string {
        return $this->email;
    }
    
    public function setWeb(?string $web): self {
        $this->web = $web;
        return $this;
    }
    
    public function getWeb(): ?string {
        return $this->web;
    }
    /**
     * @return Collection|Contact[]
     */
    public function getContacts(): Collection {
        return $this->contacts;
    }

    public function addContact(Contact $contact): self
    {
        if (!$this->contacts->contains($contact)) {
            $this->contacts[] = $contact;
            $contact->setAssociation($this);
        }

        return $this;
    }

    public function removeContact(Contact $contact): self
    {
        if ($this->contacts->contains($contact)) {
            $this->contacts->removeElement($contact);
            // set the owning side to null (unless already changed)
            if ($contact->getAssociation() === $this) {
                $contact->setAssociation(null);
            }
        }

        return $this;
    }

    
    /**
     * @return Collection|Adresse[]
     */
    public function getAdresses(): Collection {
        return $this->adresses;
    }
    
    public function addAdresse(Adresse $adresse): self
    {
        if (!$this->adresses->contains($adresse)) {
            $this->adresses[] = $adresse;
            $adresse->setAssociation($this);
        }
        
        return $this;
    }
    
    public function removeAdresse(Adresse $adresse): self
    {
        if ($this->adresses->contains($adresse)) {
            $this->adresses->removeElement($adresse);
            // set the owning side to null (unless already changed)
            if ($adresse->getAssociation() === $this) {
                $adresse->setAssociation(null);
            }
        }
        
        return $this;
    }
    
    
    /**
     * @return Collection|Poste[]
     */
    public function getPostes(): Collection
    {
        return $this->postes;
    }

    public function addPoste(Poste $poste): self
    {
        if (!$this->postes->contains($poste)) {
            $this->postes[] = $poste;
            $poste->setAssociation($this);
        }

        return $this;
    }

    public function removePoste(Poste $poste): self
    {
        if ($this->postes->contains($poste)) {
            $this->postes->removeElement($poste);
            // set the owning side to null (unless already changed)
            if ($poste->getAssociation() === $this) {
                $poste->setAssociation(null);
            }
        }

        return $this;
    }

    /**
     * @return Collection|MotsCles[]
     */
    public function getMotsCles(): Collection
    {
        return $this->motsCles;
    }

    public function addMotsCle(MotsCles $motsCle): self
    {
        if (!$this->motsCles->contains($motsCle)) {
            $this->motsCles[] = $motsCle;
        }

        return $this;
    }

    public function removeMotsCle(MotsCles $motsCle): self
    {
        if ($this->motsCles->contains($motsCle)) {
            $this->motsCles->removeElement($motsCle);
        }

        return $this;
    }

    public function resetKeywords(): self {
        foreach ($this->motsCles as $keyword) {
            $this->removeMotsCle($keyword);
        }
        return $this;
    }
    
    public function getDomaine(): ?Domaine
    {
        return $this->domaine;
    }

    public function setDomaine(?Domaine $domaine): self
    {
        $this->domaine = $domaine;

        return $this;
    }

    /**
     * @return Collection|AnneeCotisation[]
     */
    public function getCotisations(): Collection
    {
        return $this->cotisations;
    }

    public function addCotisation(CotisationAssociation $cotisation): self
    {
        if (!$this->cotisations->contains($cotisation)) {
            $this->cotisations[] = $cotisation;
        }

        return $this;
    }

    public function removeCotisation(CotisationAssociation $cotisation): self
    {
        if ($this->cotisations->contains($cotisation)) {
            $this->cotisations->removeElement($cotisation);
        }

        return $this;
    }
}
