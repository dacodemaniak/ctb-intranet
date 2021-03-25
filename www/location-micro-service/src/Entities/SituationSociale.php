<?php

namespace Ctb\Entities;


use Doctrine\ORM\Mapping as ORM;

use IDea\Core\Annotations\Api as Api;

use Ctb\Repositories\SituationSocialeRepository;
use Ctb\Entities\Traits\ParametrableEntityTrait;


/**
 * @ORM\Entity(repositoryClass=SituationSocialeRepository::class)
 * @ORM\Table(name="situation_sociale")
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
     *  routes={
     *      "all_situation",
     *      "situation_add",
     *      "situation_update",
     *      "one_benevole"
     *  },
     *  methods={"GET", "POST", "PUT"}
     * )
     */
    private $id;
    
    
    
    public function __construct() {
        $this->isActive = true;
    }
    
    public function getId(): ?int {
        return $this->id;
    }
}
