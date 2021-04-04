<?php

namespace Ctb\Entities;


use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\ORM\Mapping as ORM;
use IDea\Core\Annotations\Api;

use Ctb\Repositories\DomaineRepository;
use Ctb\Entities\Traits\ParametrableEntityTrait;

/**
 * @ORM\Entity(repositoryClass=DomaineRepository::class)
 * @ORM\Table(name="domaines")
 */
class Domaine {
    use ParametrableEntityTrait;
    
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
     *      "association_by_keyword",
     *      "all_domaine",
     *      "domaine_update",
     *      "domaine_add",
     *      "affected_domaine",
     *      "partial_name_domain", 
     *      "code_domain",
     *      "partial_domain",
     *      "all_poste",
     *      "one_benevole"
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     * )
     */
    private $id;

    /**
     * @ORM\OneToMany(targetEntity=Association::class, mappedBy="domaine")
     */
    private $associations;



    public function __construct()
    {
        $this->associations = new ArrayCollection();
        $this->isActive = true;
    }

    public function getId(): ?int
    {
        return $this->id;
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
}
