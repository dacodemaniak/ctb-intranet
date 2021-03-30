<?php

namespace Ctb\Entities;

use Ctb\Repositories\TrancheAgeRepository;
use Ctb\Entities\Traits\ParametrableEntityTrait;

use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\ORM\Mapping as ORM;

use IDea\Core\Annotations\Api as Api;

/**
 * @ORM\Entity(repositoryClass=TrancheAgeRepository::class)
 * @ORM\Table(name="tranches_age")
 */
class TrancheAge
{
    use ParametrableEntityTrait;
    
    /**
     * @ORM\Id()
     * @ORM\GeneratedValue()
     * @ORM\Column(type="integer")
     * 
     * @Api(
     *  routes={
     *      "all_tranche_age",
     *      "trancheage_add",
     *      "trancheage_update",
     *      "one_benevole",
     *      "one_poste"
     *  },
     *  methods={"GET","POST", "PUT"}
     * )
     */
    private $id;

    /**
     * @ORM\Column(type="integer")
     * 
     * @Api(
     *  routes={
     *      "all_tranche_age",
     *      "all_poste"
     *  },
     *  methods={"GET"}
     * )
     */
    private $trancheInferieure;

    /**
     * @ORM\Column(type="integer")
     * 
     * @Api(
     *  routes={
     *      "all_tranche_age",
     *      "all_poste"
     *  },
     *  methods={"GET"}
     * )
     */
    private $trancheSuperieure;

    /**
     * @ORM\ManyToMany(targetEntity=Poste::class, mappedBy="tranches")
     */
    private $postes;

    public function __construct()
    {
        $this->postes = new ArrayCollection();
        $this->isActive = 1;
    }

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getTrancheInferieure(): ?int
    {
        return $this->trancheInferieure;
    }

    public function setTrancheInferieure(int $trancheInferieure): self
    {
        $this->trancheInferieure = $trancheInferieure;

        return $this;
    }

    public function getTrancheSuperieure(): ?int
    {
        return $this->trancheSuperieure;
    }

    public function setTrancheSuperieure(int $trancheSuperieure): self
    {
        $this->trancheSuperieure = $trancheSuperieure;

        return $this;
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
            $poste->addTranch($this);
        }

        return $this;
    }

    public function removePoste(Poste $poste): self
    {
        if ($this->postes->contains($poste)) {
            $this->postes->removeElement($poste);
            $poste->removeTranch($this);
        }

        return $this;
    }
}
