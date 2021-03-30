<?php

namespace Ctb\Entities;

use Ctb\Repositories\TypePublicRepository;
use Ctb\Entities\Traits\ParametrableEntityTrait;

use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\ORM\Mapping as ORM;

use IDea\Core\Annotations\Api as Api;
/**
 * @ORM\Entity(repositoryClass=TypePublicRepository::class)
 * @ORM\Table(name="types_public")
 */
class TypePublic
{
    use ParametrableEntityTrait;
    
    /**
     * @ORM\Id()
     * @ORM\GeneratedValue()
     * @ORM\Column(type="integer")
     * 
     * @Api(
     *  routes={
     *      "all_typepublic",
     *      "typepublic_add",
     *      "typepublic_update",
     *      "one_benevole",
     *      "one_poste"
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $id;


    /**
     * @ORM\ManyToMany(targetEntity=Poste::class, mappedBy="publics")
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
            $poste->addPublic($this);
        }

        return $this;
    }

    public function removePoste(Poste $poste): self
    {
        if ($this->postes->contains($poste)) {
            $this->postes->removeElement($poste);
            $poste->removePublic($this);
        }

        return $this;
    }
}
