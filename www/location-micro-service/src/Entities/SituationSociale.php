<?php

namespace Ctb\Entities;

use Ctb\Repositories\SituationSocialeRepository;
use Ctb\Entities\Traits\ParametrableEntityTrait;

use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\ORM\Mapping as ORM;

use IDea\Core\Annotations\Api as Api;
/**
 * @ORM\Entity(repositoryClass=SituationSocialeRepository::class)
 * @ORM\Table(name="types_public")
 */
class SituationSociale
{
    use ParametrableEntityTrait;
    
    /**
     * @ORM\Id()
     * @ORM\GeneratedValue()
     * @ORM\Column(type="integer")
     *
     * @Api(
     *  routes={"all_situation"},
     *  methods={"GET"}
     * )
     */
    private $id;
    
    
    
    public function __construct()
    {
        $this->isActive = true;
    }
    
    public function getId(): ?int
    {
        return $this->id;
    }
}
