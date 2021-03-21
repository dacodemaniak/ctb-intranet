<?php
namespace Ctb\Entities\Traits;

use Doctrine\ORM\Mapping as ORM;
use IDea\Core\Annotations\Api as Api;

trait ParametrableEntityTrait {
    /**
     * @ORM\Column(type="string", length=3)
     * 
     * @var string
     * 
     * @Api(
     *  routes={
     *      "all_type_poste",
     *      "all_tranche_age",
     *      "all_typepublic_age",
     *      "all_mode_benevolat",
     *      "all_domaine",
     *      "affected_domaine",
     *      "association_short_list",
     *      "association_list",
     *      "poste_association_list",
     *      "association_add",
     *      "all_categorie_professionnelle",
     *      "categorie_add",
     *      "categorie_update",
     *      "all_niveau",
     *      "all_situation",
     *      "all_prescripteur",
     *      "all_poste"
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $code;
    
    /**
     * @ORM\Column(type="string", length=150)
     * 
     * @var string
     * 
     * @Api(
     *  routes={
     *      "all_type_poste",
     *      "all_tranche_age",
     *      "all_typepublic_age",
     *      "all_mode_benevolat",
     *      "all_domaine",
     *      "affected_domaine",
     *      "association_list",
     *      "association_short_list",
     *      "poste_association_list",
     *      "association_add",
     *      "all_categorie_professionnelle",
     *      "categorie_add",
     *      "categorie_update",
     *      "all_niveau",
     *      "all_situation",
     *      "all_prescripteur",
     *      "all_poste"
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $libelle;
    
    /**
     * @ORM\Column(type="text", nullable=true)
     * 
     * 
     * @Api(
     *  routes={
     *      "all_type_poste",
     *      "all_tranche_age",
     *      "all_typepublic_age",
     *      "all_mode_benevolat",
     *      "all_domaine",
     *      "poste_association_list",
     *      "all_categorie_professionnelle",
     *      "categorie_add",
     *      "categorie_update",
     *      "all_niveau",
     *      "all_situation",
     *      "all_prescripteur",
     *      "all_poste"
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     * @var string
     */
    private $description;
    
    /**
     * @ORM\Column(type="boolean", name="is_active")
     * 
     * @Api(
     *  routes={
     *      "poste_association_list",
     *      "all_categorie_professionnelle",
     *      "all_domaine",
     *      "categorie_add",
     *      "categorie_update",
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $isActive;
    
    public function setLibelle(string $libelle): self {
        $this->libelle = $libelle;
        return $this;
    }
    
    public function getLibelle(): ?string {
        return $this->libelle;
    }
    
    public function setCode(string $code): self {
        $this->code = $code;
        return $this;
    }
    
    public function getCode(): ?string {
        return $this->code;
    }
    
    public function setDescription(string $description): self {
        $this->description = $description;
        return $this;
    }
    
    public function getDescription(): ?string {
        return $this->description;
    }
    
    public function getIsActive(): bool {
        return $this->isActive;
    }
    
    public function setIsActive(bool $isActive): self {
        $this->isActive = $isActive;
        return $this;
    }
}

