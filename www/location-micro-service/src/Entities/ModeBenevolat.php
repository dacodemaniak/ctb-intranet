<?php

namespace Ctb\Entities;

use Ctb\Repositories\ModeBenevolatRepository;
use Ctb\Entities\Traits\ParametrableEntityTrait;

use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\ORM\Mapping as ORM;
use IDea\Core\Annotations\Api as Api;

/**
 * @ORM\Entity(repositoryClass=ModeBenevolatRepository::class)
 * @ORM\Table(name="modes_benevolat")
 */
class ModeBenevolat
{
    use ParametrableEntityTrait;
    
    /**
     * @ORM\Id()
     * @ORM\GeneratedValue()
     * @ORM\Column(type="integer")
     * 
     * @Api(
     *  routes={"all_mode_benevolat"},
     *  methods={"GET"}
     * )
     */
    private $id;

 
    /**
     * @ORM\ManyToMany(targetEntity=Poste::class, mappedBy="modes")
     */
    private $postes;
    
    /**
     * @ORM\ManyToMany(targetEntity=Benevole::class, mappedBy="modes")
     */
    private $postes;

    public function __construct()
    {
        $this->postes = new ArrayCollection();
        $this->isActive = true;
    }

    public function getId(): ?int
    {
        return $this->id;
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
            $poste->addMode($this);
        }

        return $this;
    }

    public function removePoste(Poste $poste): self
    {
        if ($this->postes->contains($poste)) {
            $this->postes->removeElement($poste);
            $poste->removeMode($this);
        }

        return $this;
    }
}
