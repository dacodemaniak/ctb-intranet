<?php
namespace Ctb\Entities\Traits;

use Doctrine\ORM\Mapping as ORM;

trait ParametrableEntityTrait {
    /**
     * @ORM\Column(type="string", length=3)
     * 
     * @var string
     */
    private $code;
    
    /**
     * @ORM\Column(type="string", length=150)
     * 
     * @var string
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
    
    public function setLibelle(string $libelle): self {
        $this->setLibelle($libelle);
        return this;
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
}

