<?php

namespace Ctb\Entities;

use Ctb\Repositories\DomaineRepository;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\ORM\Mapping as ORM;
use IDea\Core\Annotations\Api;

/**
 * @ORM\Entity(repositoryClass=DomaineRepository::class)
 * @ORM\Table(name="domaines")
 */
class Domaine
{
    /**
     * @ORM\Id()
     * @ORM\GeneratedValue()
     * @ORM\Column(type="integer")
     * 
     * @Api(
     *  routes={
     *      "association_short_list",
     *      "association_list",
     *      "association_find_byid",
     *      "association_add",
     *      "all_domain",
     *      "partial_name_domain", 
     *      "code_domain",
     *      "partial_domain",
     *      "all_poste"
     *  },
     *  methods={"GET", "POST"}
     * )
     * )
     */
    private $id;

    /**
     * @ORM\Column(type="string", length=150)
     * 
     * @Api(
     *  routes={
     *      "association_short_list",
     *      "association_list",
     *      "association_find_byid",
     *      "association_add",
     *      "all_domain",
     *      "partial_name_domain",
     *      "code_domain",
     *      "partial_domain",
     *      "all_poste"
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $domaine;

    /**
     * @ORM\OneToMany(targetEntity=Association::class, mappedBy="domaine")
     */
    private $associations;

    /**
     * @ORM\Column(type="string", length=3)
     * 
     * @Api(
     *  routes={
     *      "association_short_list",
     *      "association_list",
     *      "association_find_byid",
     *      "association_add",
     *      "all_domain",
     *      "partial_name_domain",
     *      "code_domain",
     *      "partial_domain",
     *      "all_poste"
     *  },
     *  methods={"GET", "POST"}
     * )
     */
    private $code;

    public function __construct()
    {
        $this->associations = new ArrayCollection();
    }

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getDomaine(): ?string
    {
        return $this->domaine;
    }

    public function setDomaine(string $domaine): self
    {
        $this->domaine = $domaine;

        return $this;
    }

    /**
     * @return Collection|Association[]
     */
    public function getAssociationss(): Collection
    {
        return $this->associations;
    }

    public function addAssociation(Association $association): self
    {
        if (!$this->associations->contains($association)) {
            $this->associations[] = $association;
            $association->setDomaine($this);
        }

        return $this;
    }

    public function removeAssociation(Association $association): self
    {
        if ($this->associations->contains($association)) {
            $this->associations->removeElement($association);
            // set the owning side to null (unless already changed)
            if ($association->getDomaine() === $this) {
                $association->setDomaine(null);
            }
        }

        return $this;
    }

    public function getCode(): ?string
    {
        return $this->code;
    }

    public function setCode(string $code): self
    {
        $this->code = $code;

        return $this;
    }
}
