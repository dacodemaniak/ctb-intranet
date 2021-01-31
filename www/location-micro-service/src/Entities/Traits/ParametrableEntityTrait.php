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
     *  routes={"all_type_poste"},
     *  methods={"GET"}
     * )
     */
    private $code;
    
    /**
     * @ORM\Column(type="string", length=150)
     * 
     * @var string
     * 
     * @Api(
     *  routes={"all_type_poste"},
     *  methods={"GET"}
     * )
     */
    private $libelle;
    
    /**
     * @ORM\Column(type="text", nullable=true)
     * 
     * @var string
     */
    private $description;
    
    /**
     * @ORM\Column(type="boolean", name="is_active")
     */
    private $isActive;
    
    public function setLibelle(string $libelle) {
        $this->setLibelle($libelle);
    }
    
    public function getLibelle(): ?string {
        return $this->libelle;
    }
    
    public function setCode(string $code) {
        $this->code = $code;
    }
    
    public function getCode(): ?string {
        return $this->code;
    }
    
    public function setDescription(string $description) {
        $this->description = $description;
    }
    
    public function getDescription(): ?string {
        return $this->description;
    }
}

