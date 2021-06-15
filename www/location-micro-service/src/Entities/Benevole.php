<?php
namespace Ctb\Entities;

use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\ORM\Mapping as ORM;
use IDea\Core\Annotations\Api as Api;
use Doctrine\DBAL\Types\SmallIntType;
use Doctrine\DBAL\Types\DateType;
use Ctb\Entities\ModeBenevolat;
use Doctrine\ORM\PersistentCollection;
use Ctb\Repositories\BenevoleRepository;

/**
 * @ORM\Entity(repositoryClass=BenevoleRepository::class)
 * @ORM\Table(name="benevoles")
 */
class Benevole {
    /**
     * @ORM\Id()
     * @ORM\GeneratedValue()
     * @ORM\Column(type="integer")
     *
     * @Api(
     *  routes={
     *      "all_benevole",
     *      "association_short_list", 
     *      "association_list",
     *      "association_find_byid",
     *      "association_add",
     *      "association_update",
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
     *      "all_benevole",
     *      "association_find_byid", 
     *      "contact_by_association_id",
     *      "contact_association_update",
     *      "one_benevole",
     *      "all_orientation"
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
     *      "all_benevole",
     *      "association_find_byid",
     *      "contact_by_association_id",
     *      "contact_association_update",
     *      "one_benevole",
     *      "all_orientation"
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $prenom;
    
    /**
     * @ORM\Column(type="smallint", nullable=false)
     * 
     * @Api(
     *  routes={
     *      "one_benevole"
     *  },
     *  methods={"GET", "POST"}
     * )
     * 
     * @var SmallIntType
     */
    private $genre;
    

    /**
     * @ORM\Column(name="date_naissance", type="date", nullable=false)
     * 
     * @Api(
     *  routes={
     *      "one_benevole"
     *  },
     *  methods={"GET", "POST"}
     * )
     * 
     * @var DateType
     */
    private $dateNaissance;
    
    /**
     * @ORM\Column(type="string", length=20, nullable=true)
     *
     * @Api(
      *  routes={
     *      "all_benevole",
     *      "association_find_byid",
     *      "contact_by_association_id",
     *      "contact_association_update",
     *      "one_benevole",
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
     *      "all_benevole",
     *      "association_find_byid",
     *      "contact_by_association_id",
     *      "contact_association_update",
     *      "one_benevole",
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $telephoneMobile;
    
    /**
     * @ORM\Column(type="string", length=150, nullable=true)
     *
     * @Api(
     *  routes={
     *      "all_benevole",
     *      "association_find_byid",
     *      "contact_by_association_id",
     *      "contact_association_update",
     *      "one_benevole"
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $email;
    
    
    /**
     * @ORM\Column(name="experience_professionnelle", type="text")
     *
     * @Api(
     *  routes={
     *      "poste_list",
     *      "poste_add",
     *      "poste_update",
     *      "poste_association_list",
     *      "one_benevole"
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $experienceProfessionnelle;
    
    /**
     * @ORM\Column(type="string", length=60, nullable=true)
     *
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "contact_by_association_id",
     *      "contact_association_update",
     *      "one_benevole"
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $adresse1;
    
    /**
     * @ORM\Column(type="string", length=60, nullable=true)
     *
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "contact_by_association_id",
     *      "contact_association_update",
     *      "one_benevole"
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $adresse2;
    
    /**
     * @ORM\Column(type="string", length=5)
     *
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "contact_by_association_id",
     *      "contact_association_update",
     *      "one_benevole"
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $codePostal;
    
    /**
     * @ORM\Column(type="string", length=75)
     *
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "contact_by_association_id",
     *      "contact_association_update",
     *      "one_benevole",
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $ville;
    
    
    /**
     * @ORM\Column(name="date_accueil", type="date")
     *
     * @Api(
     *  routes={
     *      "all_benevole",
     *      "association_find_byid",
     *      "contact_by_association_id",
     *      "contact_association_update",
     *      "one_benevole",
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $dateAccueil;
    
    
    
    /**
     * @ORM\Column(name="permis_conduire", type="boolean")
     * 
     * @Api(
     *  routes={
     *      "one_benevole"
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $permisConduire;
    
    /**
     * @ORM\Column(name="type_permis", type="smallint")
     * 
     * @Api(
     *  routes={
     *      "one_benevole"
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $typePermis;
    
    
    /**
     * @ORM\Column(name="vehicule_personnel", type="boolean")
     * 
     * @Api(
     *  routes={
     *      "one_benevole"
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $vehiculePersonnel;
    
    /**
     * @ORM\Column(name="deja_partique", type="boolean")
     * 
     * @Api(
     *  routes={
     *      "one_benevole"
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $dejaPratique;
    
    
    /**
     * @ORM\Column(name="experience_benevolat", type="text")
     *
     * @Api(
     *  routes={
     *      "poste_list",
     *      "poste_add",
     *      "poste_update",
     *      "poste_association_list",
     *      "one_benevole",
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $experienceBenevolat;
    
    
    /**
     * @ORM\Column(name="diffusion_fiche", type="boolean")
     * 
     * @Api(
     *  routes={
     *      "one_benevole"
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $diffusionFiche;
    
    /**
     * @ORM\ManyToMany(targetEntity=ModeBenevolat::class)
     *
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "one_benevole"
     *  },
     *  methods={"GET"}
     * )
     */
    private $modes;
    
    /**
     * @ORM\ManyToMany(targetEntity=TypePoste::class)
     *
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "one_benevole",
     *      "all_benevole"
     *  },
     *  methods={"GET"}
     * )
     */
    private $typesPoste;
    
    /**
     * @ORM\ManyToOne(targetEntity=SituationSociale::class)
     * @ORM\JoinColumn(nullable=false)
     * 
     * @Api(
     *  routes={
     *      "one_benevole"
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $situationSociale;
    
    /**
     * @ORM\ManyToOne(targetEntity=NiveauEtude::class)
     * @ORM\JoinColumn(nullable=false)
     * 
     * 
     * @Api(
     *  routes={
     *      "one_benevole"
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $niveauEtude;
    
    /**
     * @ORM\ManyToOne(targetEntity=CategorieProfessionnelle::class)
     * @ORM\JoinColumn(nullable=false)
     * 
     * @Api(
     *  routes={
     *      "one_benevole"
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $categorieProfessionnelle;
    
    /**
     * @ORM\ManyToOne(targetEntity=Prescripteur::class)
     * @ORM\JoinColumn(nullable=false)
     * 
     * @Api(
     *  routes={
     *      "one_benevole"
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $prescripteur;
    
    /**
     * @ORM\ManyToOne(targetEntity=Accueillant::class)
     * @ORM\JoinColumn(nullable=false)
     *
     * @Api(
     *  routes={
     *      "one_benevole"
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $accueillant;
    
    /**
     * @ORM\OneToMany(targetEntity=Orientation::class, mappedBy="benevole")
     *
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "one_benevole"
     *  },
     *  methods={"GET"}
     * )
     */
    private $orientations;
    
    public function __construct() {
        $this->modes = new ArrayCollection();
        $this->typesPoste = new ArrayCollection();
        $this->orientations = new ArrayCollection();
    }
    
    /**
     * @return int null
     */
    public function getId(): ?int
    {
        return $this->id;
    }

    /**
     * @return string
     */
    public function getNom(): string
    {
        return $this->nom;
    }

    /**
     * @return mixed
     */
    public function getPrenom(): string
    {
        return $this->prenom;
    }

    /**
     * @return \Doctrine\DBAL\Types\SmallIntType
     */
    public function getGenre(): int
    {
        return $this->genre;
    }

    /**
     * @return \Doctrine\DBAL\Types\DateType
     */
    public function getDateNaissance(): \DateTime
    {
        return $this->dateNaissance;
    }

    /**
     * @return mixed
     */
    public function getTelephoneFixe(): string
    {
        return $this->telephoneFixe;
    }

    /**
     * @return mixed
     */
    public function getTelephoneMobile(): string
    {
        return $this->telephoneMobile;
    }

    /**
     * @return mixed
     */
    public function getEmail(): string
    {
        return $this->email;
    }

    /**
     * @return mixed
     */
    public function getExperienceProfessionnelle(): string
    {
        return $this->experienceProfessionnelle;
    }

    /**
     * @return mixed
     */
    public function getAdresse1(): string
    {
        return $this->adresse1;
    }

    /**
     * @return mixed
     */
    public function getAdresse2(): string
    {
        return $this->adresse2;
    }

    /**
     * @return mixed
     */
    public function getCodePostal(): string
    {
        return $this->codePostal;
    }

    /**
     * @return mixed
     */
    public function getVille(): string
    {
        return $this->ville;
    }

    /**
     * @return mixed
     */
    public function getDateAccueil(): \DateTime
    {
        return $this->dateAccueil;
    }

    /**
     * @return mixed
     */
    public function getPermisConduire(): bool
    {
        return $this->permisConduire;
    }

    /**
     * @return mixed
     */
    public function getTypePermis(): int
    {
        return $this->typePermis;
    }

    /**
     * @return mixed
     */
    public function getVehiculePersonnel(): bool
    {
        return $this->vehiculePersonnel;
    }

    /**
     * @return mixed
     */
    public function getDejaPratique(): bool
    {
        return $this->dejaPratique;
    }

    /**
     * @return mixed
     */
    public function getExperienceBenevolat(): string
    {
        return $this->experienceBenevolat;
    }

    /**
     * @return mixed
     */
    public function getDiffusionFiche(): bool
    {
        return $this->diffusionFiche;
    }

    /**
     * @return mixed
     */
    public function getSituationSociale(): SituationSociale
    {
        return $this->situationSociale;
    }

    /**
     * @return mixed
     */
    public function getNiveauEtude(): NiveauEtude
    {
        return $this->niveauEtude;
    }

    /**
     * @return mixed
     */
    public function getCategorieProfessionnelle(): CategorieProfessionnelle
    {
        return $this->categorieProfessionnelle;
    }

    /**
     * @return mixed
     */
    public function getPrescripteur(): Prescripteur
    {
        return $this->prescripteur;
    }

    /**
     * @param mixed $nom
     */
    public function setNom(string $nom)
    {
        $this->nom = $nom;
    }

    /**
     * @param mixed $prenom
     */
    public function setPrenom(string $prenom)
    {
        $this->prenom = $prenom;
    }

    /**
     * @param \Doctrine\DBAL\Types\SmallIntType $genre
     */
    public function setGenre(int $genre)
    {
        $this->genre = $genre;
    }

    /**
     * @param \Doctrine\DBAL\Types\DateType $dateNaissance
     */
    public function setDateNaissance(\DateTimeInterface $dateNaissance)
    {
        $this->dateNaissance = $dateNaissance;
    }

    /**
     * @param mixed $telephoneFixe
     */
    public function setTelephoneFixe(string $telephoneFixe)
    {
        $this->telephoneFixe = $telephoneFixe;
    }

    /**
     * @param mixed $telephoneMobile
     */
    public function setTelephoneMobile(string $telephoneMobile)
    {
        $this->telephoneMobile = $telephoneMobile;
    }

    /**
     * @param mixed $email
     */
    public function setEmail(string $email)
    {
        $this->email = $email;
    }

    /**
     * @param mixed $experienceProfessionnelle
     */
    public function setExperienceProfessionnelle(string $experienceProfessionnelle)
    {
        $this->experienceProfessionnelle = $experienceProfessionnelle;
    }

    /**
     * @param mixed $adresse1
     */
    public function setAdresse1(string $adresse1)
    {
        $this->adresse1 = $adresse1;
    }

    /**
     * @param mixed $adresse2
     */
    public function setAdresse2(string $adresse2)
    {
        $this->adresse2 = $adresse2;
    }

    /**
     * @param mixed $codePostal
     */
    public function setCodePostal(string $codePostal)
    {
        $this->codePostal = $codePostal;
    }

    /**
     * @param mixed $ville
     */
    public function setVille(string $ville)
    {
        $this->ville = $ville;
    }

    /**
     * @param mixed $dateAccueil
     */
    public function setDateAccueil(\DateTimeInterface $dateAccueil)
    {
        $this->dateAccueil = $dateAccueil;
    }

    /**
     * @param mixed $permisConduire
     */
    public function setPermisConduire(bool $permisConduire)
    {
        $this->permisConduire = $permisConduire;
    }

    /**
     * @param mixed $typePermis
     */
    public function setTypePermis(int $typePermis)
    {
        $this->typePermis = $typePermis;
    }

    /**
     * @param mixed $vehiculePersonnel
     */
    public function setVehiculePersonnel(bool $vehiculePersonnel)
    {
        $this->vehiculePersonnel = $vehiculePersonnel;
    }

    /**
     * @param mixed $dejaPratique
     */
    public function setDejaPratique(bool $dejaPratique)
    {
        $this->dejaPratique = $dejaPratique;
    }

    /**
     * @param mixed $experienceBenevolat
     */
    public function setExperienceBenevolat(string $experienceBenevolat)
    {
        $this->experienceBenevolat = $experienceBenevolat;
    }

    /**
     * @param mixed $diffusionFiche
     */
    public function setDiffusionFiche(bool $diffusionFiche)
    {
        $this->diffusionFiche = $diffusionFiche;
    }

    /**
     * @param mixed $situationSociale
     */
    public function setSituationSociale(SituationSociale $situationSociale)
    {
        $this->situationSociale = $situationSociale;
    }

    /**
     * @param mixed $niveauEtude
     */
    public function setNiveauEtude(NiveauEtude $niveauEtude)
    {
        $this->niveauEtude = $niveauEtude;
    }

    /**
     * @param mixed $categorieProfessionnelle
     */
    public function setCategorieProfessionnelle(CategorieProfessionnelle $categorieProfessionnelle)
    {
        $this->categorieProfessionnelle = $categorieProfessionnelle;
    }

    /**
     * @param mixed $prescripteur
     */
    public function setPrescripteur(Prescripteur $prescripteur)
    {
        $this->prescripteur = $prescripteur;
    }

    public function getAccueillant(): Accueillant {
        return $this->accueillant;
    }
    
    public function setAccueillant(Accueillant $accueillant): self {
        $this->accueillant = $accueillant;
        
        return $this;
    }
    
    public function addMode(ModeBenevolat $mode) {
        $this->modes->add($mode);
    }
    
    public function removeMode(ModeBenevolat $mode) {
        if ($this->modes->contains($mode)) {
            $this->modes->remove($mode);
        }
    }
    
    public function resetModes() {
        foreach ($this->modes as $mode) {
            $this->modes->removeElement($mode);
        }
    }
    
    public function getModes(): PersistentCollection {
        return $this->modes;
    }
    
    public function addTypePoste(TypePoste $type) {
        $this->typesPoste->add($type);
    }
    
    public function removeTypePoste(TypePoste $type) {
        if ($this->typesPoste->contains($type)) {
            $this->typesPoste->remove($type);
        }
    }
    
    public function resetTypePoste() {
        foreach ($this->typesPoste as $typePoste) {
            $this->typesPoste->removeElement($typePoste);
        }
    }
    
    public function getTypesPoste(): PersistentCollection {
        return $this->typesPoste;
    }
    
    /**
     * @return Collection|Orientation[]
     */
    public function getOrientations(): Collection
    {
        return $this->orientations;
    }
    
    public function addOrientation(Orientation $orientation): self
    {
        if (!$this->orientations->contains($orientation)) {
            $this->orientations[] = $orientation;
        }
        
        return $this;
    }
    
    public function removeOrientation(Orientation $orientation): self
    {
        if ($this->orientations->contains($orientation)) {
            $this->orientations->removeElement($orientation);
        }
        
        return $this;
    }
    
    public function resetOrientations(): void {
        foreach ($this->orientations as $orientation) {
            $this->orientations->removeElement($orientation);
        }
    }
    
}

