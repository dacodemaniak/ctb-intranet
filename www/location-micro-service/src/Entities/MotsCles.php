<?php

namespace Ctb\Entities;


use Ctb\Repositories\MotsClesRepository;
use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\ORM\Mapping as ORM;
use IDea\Core\Annotations\Api as Api;

/**
 * @ORM\Entity(repositoryClass=MotsClesRepository::class)
 * @ORM\Table(name="mots_cles")
 */
class MotsCles
{
    /**
     * @ORM\Id()
     * @ORM\GeneratedValue()
     * @ORM\Column(type="integer")
     * 
     * @Api(
     *  routes={
     *      "partial_keyword",
     *      "association_find_byid",
     *      "keyword_associations",
     *      "all_poste"
     *  },
     *  methods={"GET"}
     * )
     */
    private $id;

    /**
     * @ORM\Column(type="string", length=150)
     * 
     * @Api(
     *  routes={
     *      "partial_keyword",
     *      "association_find_byid",
     *      "keyword_associations",
     *      "all_poste"
     *  },
     *  methods={"GET"}
     * )
     */
    private $motCle;

    /**
     * @ORM\ManyToMany(targetEntity=Association::class, mappedBy="motsCles")
     */
    private $associations;

    public function __construct()
    {
        $this->associations = new ArrayCollection();
    }

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getMotCle(): ?string
    {
        return $this->motCle;
    }

    public function setMotCle(string $motCle): self
    {
        $this->motCle = $motCle;

        return $this;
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
