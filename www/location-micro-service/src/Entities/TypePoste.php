<?php

namespace Ctb\Entities;

use Ctb\Repositories\TypePosteRepository;
use Ctb\Entities\Traits\ParametrableEntityTrait;

use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\ORM\Mapping as ORM;
use IDea\Core\Annotations\Api as Api;

/**
 * @ORM\Entity(repositoryClass=TypePosteRepository::class)
 * @ORM\Table(name="types_poste")
 */
class TypePoste
{
    use ParametrableEntityTrait;
    
    /**
     * @ORM\Id()
     * @ORM\GeneratedValue()
     * @ORM\Column(type="integer")
     * 
     * @Api(
     *  routes={
     *      "all_type_poste",
     *      "typeposte_add",
     *      "typeposte_update",
     *      "affected_type_poste",
     *      "all_benevole",
     *      "one_benevole",
     *      "one_poste",
     *      "association_short_list"
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $id;

    /**
     * @ORM\OneToMany(targetEntity=Poste::class, mappedBy="type")
     * 
     * @Api(
     *  routes={
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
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
            $poste->setType($this);
        }

        return $this;
    }

    public function removePoste(Poste $poste): self
    {
        if ($this->postes->contains($poste)) {
            $this->postes->removeElement($poste);
            // set the owning side to null (unless already changed)
            if ($poste->getType() === $this) {
                $poste->setType(null);
            }
        }

        return $this;
    }
}
