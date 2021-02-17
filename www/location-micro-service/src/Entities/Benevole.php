<?php
namespace Ctb\Entities;

use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\ORM\Mapping as ORM;
use IDea\Core\Annotations\Api as Api;
use Doctrine\DBAL\Types\SmallIntType;
use Doctrine\DBAL\Types\DateType;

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
     *  routes={"association_short_list", "association_list", "association_find_byid", "association_add", "association_update"},
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $id;
    
    /**
     * @ORM\Column(type="string", length=75)
     *
     * @Api(
     *  routes={"association_find_byid", "contact_by_association_id", "contact_association_update"},
     *  methods={"GET", "POST"}
     * )
     */
    private $nom;
    
    /**
     * @ORM\Column(type="string", length=75, nullable=true)
     *
     * @Api(
     *  routes={"association_find_byid", "contact_by_association_id", "contact_association_update"},
     *  methods={"GET", "POST"}
     * )
     */
    private $prenom;
    
    /**
     * @ORM\Column(type="smallint", nullable=false)
     * 
     * @var SmallIntType
     */
    private $genre;
    

    /**
     * @ORM\Column(name="date_naissance", type="date", nullable=false)
     * 
     * @var DateType
     */
    private $dateNaissance;
    
    /**
     * @ORM\Column(type="string", length=20, nullable=true)
     *
     * @Api(
     *  routes={"association_find_byid", "contact_by_association_id", "contact_association_update"},
     *  methods={"GET", "POST"}
     * )
     */
    private $telephoneFixe;
    
    /**
     * @ORM\Column(type="string", length=20, nullable=true)
     *
     * @Api(
     *  routes={"association_find_byid", "contact_by_association_id", "contact_association_update"},
     *  methods={"GET", "POST"}
     * )
     */
    private $telephoneMobile;
    
    /**
     * @ORM\Column(type="string", length=150, nullable=true)
     *
     * @Api(
     *  routes={"association_find_byid", "contact_by_association_id", "contact_association_update"},
     *  methods={"GET", "POST"}
     * )
     */
    private $email;
    
    
    /**
     * @ORM\Column(name="experience_professionnelle", type="text")
     *
     * @Api(
     *  routes={"poste_list", "poste_add", "poste_update", "poste_association_list"},
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $experienceProfessionnelle;
    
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
    
    
    /**
     * @ORM\Column(name="date_accueil", type="date")
     *
     * @Api(
     *  routes={"association_short_list", "association_list", "association_add", "association_update"},
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $dateAccueil;
    
    
    
    /**
     * @ORM\Column(name="permis_conduire", type="boolean")
     */
    private $permisConduire;
    
    /**
     * @ORM\Column(name="type_permis", type="smallint")
     */
    private $typePermis;
    
    
    /**
     * @ORM\Column(name="vehicule_personnel", type="boolean")
     */
    private $vehiculePersonnel;
    
    /**
     * @ORM\Column(name="deja_partique", type="boolean")
     */
    private $dejaPratique;
    
    
    /**
     * @ORM\Column(name="experience_benevolat", type="text")
     *
     * @Api(
     *  routes={"poste_list", "poste_add", "poste_update", "poste_association_list"},
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $experienceBenevolat;
    
    
    /**
     * @ORM\Column(name="diffusion_fiche", type="boolean")
     */
    private $diffusionFiche;
    
    /**
     * @ORM\ManyToMany(targetEntity=ModeBenevolat::class)
     *
     * @Api(
     *  routes={"association_find_byid"},
     *  methods={"GET"}
     * )
     */
    private $modes;
    
    /**
     * @ORM\ManyToMany(targetEntity=TypePoste::class)
     *
     * @Api(
     *  routes={"association_find_byid"},
     *  methods={"GET"}
     * )
     */
    private $typesPoste;
    
    /**
     * @ORM\ManyToOne(targetEntity=SituationSociale::class)
     * @ORM\JoinColumn(nullable=false)
     */
    private $situationSociale;
    
    /**
     * @ORM\ManyToOne(targetEntity=NiveauEtude::class)
     * @ORM\JoinColumn(nullable=false)
     */
    private $niveauEtude;
    
    /**
     * @ORM\ManyToOne(targetEntity=CategorieProfessionnelle::class)
     * @ORM\JoinColumn(nullable=false)
     */
    private $categorieProfessionnelle;
    
    /**
     * @ORM\ManyToOne(targetEntity=Prescripteur::class)
     * @ORM\JoinColumn(nullable=false)
     */
    private $prescripteur;
    
    public function __construct() {
        
    }
}

