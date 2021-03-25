<?php
namespace Ctb\Entities;

/**
 * @name Prescripteur
 * @author IDea Factory (jean-luc.a@ideafactory.fr) - Feb-2021
 * @version 1.0.0
 * @category Entity
 * @abstract Entity Prescripteur
 */

use Doctrine\ORM\Mapping as ORM;

use IDea\Core\Annotations\Api as Api;

use Ctb\Repositories\PrescripteurRepository;

use Ctb\Entities\Traits\ParametrableEntityTrait;

/**
 * @ORM\Entity(repositoryClass=PrescripteurRepository::class)
 * @ORM\Table(name="prescripteur")
 */
class Prescripteur{
	use ParametrableEntityTrait;

	/**
	 * @ORM\Id()
	 * @ORM\GeneratedValue()
	 * @ORM\Column(type="integer")
	 *
	 * @Api(
	 *  routes={
     *      "all_prescripteur",
     *      "prescripteur_add",
     *      "prescripteur_update",
     *      "one_benevole"
	 * },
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