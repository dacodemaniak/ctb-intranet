<?php
namespace Ctb\Entities;

/**
 * @name CategorieProfessionnelle
 * @author IDea Factory (jean-luc.a@ideafactory.fr) - Feb-2021
 * @version 1.0.0
 * @category Entity
 * @abstract Entity CategorieProfessionnelle
 */

use Doctrine\ORM\Mapping as ORM;

use IDea\Core\Annotations\Api as Api;

use Ctb\Repositories\CategorieProfessionnelleRepository;

use Ctb\Entities\Traits\ParametrableEntityTrait;

/**
 * @ORM\Entity(repositoryClass=CategorieProfessionnelleRepository::class)
 * @ORM\Table(name="categorie_professionnelle")
 */
class CategorieProfessionnelle {
	use ParametrableEntityTrait;

	/**
	 * @ORM\Id()
	 * @ORM\GeneratedValue()
	 * @ORM\Column(type="integer")
	 *
	 * @Api(
	 *  routes={
	 *     "all_categorie_professionnelle",
     *      "categorie_add",
     *      "categorie_update",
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