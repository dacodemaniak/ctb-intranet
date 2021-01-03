<?php

namespace Ctb\Entities;

use Ctb\Repositories\AnneeCotisationRepository;
use Doctrine\ORM\Mapping as ORM;
use IDea\Core\Annotations\Api as Api;

/**
 * @ORM\Entity(repositoryClass=AnneeCotisationRepository::class)
 * @ORM\Table(name="annees_cotisation")
 */
class AnneeCotisation
{
    /**
     * @ORM\Id()
     * @ORM\GeneratedValue()
     * @ORM\Column(type="integer")
     * 
     * @Api(
     *  routes={"association_find_byid"},
     *  methods={"GET"}
     * )
     */
    private $id;

    /**
     * @ORM\Column(type="integer")
     * 
     * @Api(
     *  routes={"association_find_byid"},
     *  methods={"GET"}
     * )
     */
    private $annee;

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getAnnee(): ?int
    {
        return $this->annee;
    }

    public function setAnnee(int $annee): self
    {
        $this->annee = $annee;

        return $this;
    }
}
