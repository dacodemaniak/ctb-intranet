<?php
namespace Ctb\Entities;

use Ctb\Repositories\CotisationAssociationRepository;
use Doctrine\ORM\Mapping as ORM;
use IDea\Core\Annotations\Api as Api;

/**
 * @ORM\Entity
 * @ORM\Table(
 *  name="cotisations_association",
 *  uniqueConstraints= {
 *      @ORM\UniqueConstraint(name="cotisation_association_unique", columns={"anneeCotisation_id","association_id"})
 *  }
 * )
 *
 */
class CotisationAssociation {
    /**
     * @ORM\Id
     * @ORM\GeneratedValue
     * @ORM\Column(type="integer")
     * 
     * @Api(
     *  routes={"association_find_byid"},
     *  methods={"GET"}
     * )
     * 
     * @var integer
     * 
     */
    private $id;
    
    /**
     * @ORM\Column(type="float")
     * 
     * @Api(
     *  routes={"association_find_byid"},
     *  methods={"GET"}
     * )
     * 
     * @var float
     */
    private $montant;
    
    /**
     * @ORM\ManyToOne(targetEntity=Association::class, inversedBy="cotisations")
     * 
     * @var Association
     */
    private $association;
    
    /**
     * @ORM\ManyToOne(targetEntity="AnneeCotisation")
     * 
     * @Api(
     *  routes={"association_find_byid"},
     *  methods={"GET"}
     * )
     * 
     * @var AnneeCotisation
     */
    private $anneeCotisation;
    
    public function getId(): ?int {
        return $this->id;
    }
    
    public function getMontant(): float {
        return $this->montant;
    }
    
    public function setMontant(float $montant): self {
        $this->montant = $montant;
        
        return $this;
    }
    
    public function getAssociation(): Association {
        return $this->association;
    }
    
    public function setAssociation(Association $association): self {
        $this->association = $association;
        
        return $this;
    }
    
    public function getAnneeCotisation(): AnneeCotisation {
        return $this->anneeCotisation;
    }
    
    public function setAnneeCotisation(AnneeCotisation $anneeCotisation): self {
        $this->anneeCotisation = $anneeCotisation;
        
        return $this;
    }
}

