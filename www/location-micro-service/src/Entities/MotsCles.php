<?php

namespace Ctb\Entities;


use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\ORM\Mapping as ORM;

use IDea\Core\Annotations\Api as Api;

use Ctb\Repositories\MotsClesRepository;
use Ctb\Entities\Traits\ParametrableEntityTrait;



/**
 * @ORM\Entity(repositoryClass=MotsClesRepository::class)
 * @ORM\Table(name="mots_cles")
 */
class MotsCles {
    use ParametrableEntityTrait;
    /**
     * @ORM\Id()
     * @ORM\GeneratedValue()
     * @ORM\Column(type="integer")
     * 
     * @Api(
     *  routes={
     *      "partial_keyword",
     *      "keyword_all",
     *      "keyword_add",
     *      "keyword_update",
     *      "association_find_byid",
     *      "/association/list",
     *      "association_short_list",
     *      "keyword_associations",
     *      "affected_mots_cles",
     *      "all_poste"
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $id;


    /**
     * @ORM\ManyToMany(targetEntity=Association::class, mappedBy="motsCles")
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
    public function getAssociations(): Collection
    {
        return $this->associations;
    }

    public function addAssociation(Association $association): self
    {
        if (!$this->associations->contains($association)) {
            $this->associations[] = $association;
            $association->addMotsCle($this);
        }

        return $this;
    }

    public function removeAssociation(Association $association): self
    {
        if ($this->associations->contains($association)) {
            $this->associations->removeElement($association);
            $association->removeMotsCle($this);
        }

        return $this;
    }
}
