<?php
namespace Ctb\Entities;

use Doctrine\ORM\Mapping as ORM;
use IDea\Core\Annotations\Api as Api;

use Ctb\Repositories\OrientationRepository;
use Ctb\Controllers\ModeBenevolat;

/**
 * @ORM\Entity(repositoryClass=OrientationRepository::class)
 * @ORM\Table(
 *  name="orientation",
 *  uniqueConstraints= {
 *      @ORM\UniqueConstraint(name="orientation_unique", columns={"benevole_id","poste_id"})
 *  }
 * )
 *
 */
class Orientation {
    
    /**
     * @ORM\Id
     * @ORM\GeneratedValue
     * @ORM\Column(type="integer")
     *
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "one_benevole",
     *      "all_orientation"
     *  },
     *  methods={"GET"}
     * )
     *
     * @var integer
     *
     */
    private $id;
    
    /**
     * @ORM\Column(type="datetime")
     *
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "one_benevole",
     *      "all_orientation"
     *  },
     *  methods={"GET"}
     * )
     *
     * @var \DateTime
     */
    private $date;
    
    /**
     * @ORM\ManyToOne(targetEntity=Benevole::class, inversedBy="orientations", cascade={"remove"})
     * @ORM\JoinColumn(name="benevole_id", referencedColumnName="id", onDelete="CASCADE")
     *
     *
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "all_orientation"
     *  },
     *  methods={"GET"}
     * )
     * 
     * @var Benevole
     */
    private $benevole;
    
    /**
     * @ORM\ManyToOne(targetEntity="Poste")
     *
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "one_benevole",
     *      "all_orientation"
     *  },
     *  methods={"GET"}
     * )
     *
     * @var Poste
     */
    private $poste;
    
    /**
     * @ORM\ManyToOne(targetEntity="ModeBenevolat")
     * @ORM\JoinColumn(name="mode_benevolat_id", nullable=true)
     *
     * @Api(
     *  routes={
     *      "association_find_byid",
     *      "one_benevole"
     *  },
     *  methods={"GET"}
     * )
     *
     * @var ModeBenevolat
     */
    private $mode;
    
    
    /**
     * @ORM\Column(name="activite_confiee", type="text", nullable=true)
     * 
     * @var string
     */
    private $activiteConfiee;
    
    /**
     * @ORM\Column(name="reponse_association", type="boolean", nullable=true)
     * 
     * @Api(
     *  routes={
     *      "all_orientation"
     *  },
     *  methods={"GET"}
     * )
     * 
     * @var bool
     */
    private $reponseAssociation;
    
    /**
     * @ORM\Column(name="motif_refus_association", type="string", length=128, nullable=true)
     * 
     * @Api(
     *  routes={
     *      "all_orientation"
     *  },
     *  methods={"GET"}
     * )
     * 
     * @var string
     */
    private $motifRefusAssociation;
    
    /**
     * @ORM\Column(name="reponse_benevole", type="boolean", nullable=true)
     * 
     * @Api(
     *  routes={
     *      "all_orientation"
     *  },
     *  methods={"GET"}
     * )
     * 
     * @var bool
     */
    private $reponseBenevole;
    
    /**
     * @ORM\Column(name="motif_refus_benevole", type="string", length=128, nullable=true)
     * 
     * @Api(
     *  routes={
     *      "all_orientation"
     *  },
     *  methods={"GET"}
     * )
     *  
     * @var string
     */
    private $motifRefusBenevole;
    
    public function __construct() {
        $this->date = new \DateTime();
    }
    /**
     * @return number
     */
    public function getId(): ?int
    {
        return $this->id;
    }

    /**
     * @return \DateTime
     */
    public function getDate(): \DateTime
    {
        return $this->date;
    }

    /**
     * @param \DateTime $date
     */
    public function setDate(\DateTime $date)
    {
        $this->date = $date;
    }
    /**
     * @return \Ctb\Entities\Benevole
     */
    public function getBenevole(): Benevole
    {
        return $this->benevole;
    }

    /**
     * @return \Ctb\Entities\Poste
     */
    public function getPoste(): Poste
    {
        return $this->poste;
    }

    /**
     * @param \Ctb\Entities\Benevole $benevole
     */
    public function setBenevole(Benevole $benevole)
    {
        $this->benevole = $benevole;
    }

    /**
     * @param \Ctb\Entities\Poste $poste
     */
    public function setPoste(Poste $poste)
    {
        $this->poste = $poste;
    }
    
    /**
     * 
     * @param ModeBenevolat $mode
     * @return self
     */
    public function setModeBenevolat(ModeBenevolat $mode): self {
        $this->mode = $mode;
        
        return $this;
    }
    
    public function getModeBenevolat(): ?ModeBenevolat {
        return $this->mode;
    }
    
    public function mode(ModeBenevolat $mode = null): ?ModeBenevolat {
        if ($mode !== null) {
            $this->mode = $mode;
            return $this;
        }
        return $this->mode;
    }
    
    public function setReponseAssociation(?bool $reponse): self {
        $this->reponseAssociation = $reponse;
        
        return $this;
    }
    
    public function getReponseAssociation(): ?bool {
        return $this->reponseAssociation;
    }
    
    public function setMotifRefusAssociation(?string $motif): self {
        $this->motifRefusAssociation = $motif;
        
        return $this;
    }
    
    public function getMotifRefusAssociation(): ?string {
        return $this->motifRefusAssociation;
    }
    
    public function setReponseBenevole(?bool $reponse): self {
        $this->reponseBenevole = $reponse;
        
        return $this;
    }
    
    public function getReponseBenevole(): ?bool {
        return $this->reponseBenevole;
    }
    
    public function setMotifRefusBenevole(?string $motif): self {
        $this->motifRefusBenevole = $motif;
        
        return $this;
    }
    
    public function getMotifRefusBenevole(): ?string {
        return $this->motifRefusBenevole;
    }
    
    public function setActiviteConfiee(string $activite): self {
        $this->activiteConfiee = $activite;
        
        return $this;
    }
    

    
    public function getActiviteConfiee(): ?string {
        return $this->activiteConfiee;
    }
    
}

