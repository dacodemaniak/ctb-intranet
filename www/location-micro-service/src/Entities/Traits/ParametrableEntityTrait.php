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
     *      "affected_type_poste",
     *      "all_tranche_age",
     *      "trancheage_add",
     *      "trancheage_update",
     *      "all_typepublic",
     *      "typepublic_add",
     *      "typepublic_update",
     *      "all_mode_benevolat",
     *      "all_domaine",
     *      "affected_domaine",
     *      "domaine_update",
     *      "domaine_add",
     *      "modebenevolat_add",
     *      "modebenevolat_update",
     *      "association_short_list",
     *      "association_list",
     *      "association_by_keyword",
     *      "association_download",
     *      "affected_mots_cles",
     *      "association_find_byid",
     *      "poste_association_list",
     *      "association_add",
     *      "all_categorie_professionnelle",
     *      "categorie_add",
     *      "categorie_update",
     *      "all_niveau",
     *      "niveau_add",
     *      "niveau_update",
     *      "all_situation",
     *      "situation_add",
     *      "situation_update",
     *      "all_prescripteur",
     *      "prescripteur_add",
     *      "prescripteur_update",
     *      "all_poste",
     *      "one_poste",
     *      "typeposte_add",
     *      "typeposte_update",
     *      "one_benevole",
     *      "all_benevole",
     *      "partial_keyword",
     *      "keyword_associations",
     *      "keyword_all",
     *      "keyword_add",
     *      "keyword_update"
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
     *      "affected_type_poste",
     *      "all_tranche_age",
     *      "trancheage_add",
     *      "trancheage_update",
     *      "all_typepublic",
     *      "typepublic_add",
     *      "typepublic_update",
     *      "all_mode_benevolat",
     *      "all_domaine",
     *      "affected_domaine",
     *      "domaine_update",
     *      "domaine_add",
     *      "modebenevolat_add",
     *      "modebenevolat_update",
     *      "association_list",
     *      "association_short_list",
     *      "association_by_keyword",
     *      "association_download",
     *      "affected_mots_cles",
     *      "association_find_byid",
     *      "poste_association_list",
     *      "association_add",
     *      "all_categorie_professionnelle",
     *      "categorie_add",
     *      "categorie_update",
     *      "all_niveau",
     *      "niveau_add",
     *      "niveau_update",
     *      "all_situation",
     *      "situation_add",
     *      "situation_update",
     *      "all_prescripteur",
     *      "prescripteur_add",
     *      "prescripteur_update",
     *      "all_poste",
     *      "one_poste",
     *      "typeposte_add",
     *      "typeposte_update",
     *      "one_benevole",
     *      "all_benevole",
     *      "partial_keyword",
     *      "keyword_associations",
     *      "keyword_all",
     *      "keyword_add",
     *      "keyword_update"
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
     *      "affected_type_poste",
     *      "all_tranche_age",
     *      "trancheage_add",
     *      "trancheage_update",
     *      "all_typepublic",
     *      "typepublic_add",
     *      "typepublic_update",
     *      "all_mode_benevolat",
     *      "all_domaine",
     *      "domaine_update",
     *      "domaine_add",
     *      "modebenevolat_add",
     *      "modebenevolat_update",
     *      "poste_association_list",
     *      "all_categorie_professionnelle",
     *      "categorie_add",
     *      "categorie_update",
     *      "all_niveau",
     *      "niveau_add",
     *      "niveau_update",
     *      "all_situation",
     *      "situation_add",
     *      "situation_update",
     *      "all_prescripteur",
     *      "prescripteur_add",
     *      "prescripteur_update",
     *      "all_poste",
     *      "one_poste",
     *      "typeposte_add",
     *      "typeposte_update",
     *      "one_benevole",
     *      "partial_keyword",
     *      "affected_mots_cles",
     *      "keyword_associations",
     *      "keyword_all",
     *      "keyword_add",
     *      "keyword_update"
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
     *      "domaine_update",
     *      "domaine_add",
     *      "all_mode_benevolat",
     *      "modebenevolat_add",
     *      "modebenevolat_update",
     *      "categorie_add",
     *      "categorie_update",
     *      "all_niveau",
     *      "niveau_add",
     *      "niveau_update",
     *      "all_situation",
     *      "situation_add",
     *      "situation_update",
     *      "all_type_poste",
     *      "affected_type_poste",
     *      "typeposte_add",
     *      "typeposte_update",
     *      "all_typepublic",
     *      "typepublic_add",
     *      "typepublic_update",
     *      "all_prescripteur",
     *      "prescripteur_add",
     *      "prescripteur_update",
     *      "all_tranche_age",
     *      "trancheage_add",
     *      "trancheage_update",
     *      "one_benevole",
     *      "one_poste",
     *      "partial_keyword",
     *      "affected_mots_cles",
     *      "keyword_associations",
     *      "keyword_all",
     *      "keyword_add",
     *      "keyword_update"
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
    
    public function setDescription(?string $description): self {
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

