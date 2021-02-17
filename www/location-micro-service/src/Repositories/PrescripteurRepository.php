<?php
namespace Ctb\Repositories;
use Doctrine\Persistence\Mapping\ClassMetadata;
use Doctrine\ORM\EntityManagerInterface;
use IDea\Core\ORM\Repository\CommonRepository;
use Ctb\Entities\Prescripteur;
class PrescripteurRepository extends CommonRepository {
	public function __construct(EntityManagerInterface $em, ClassMetadata $class) {
		parent::__construct($em, $class);

		$this->class = Prescripteur::class;
		$this->alias = 'p';
	}

	/**
	 * Returns all of Prescripteur
	 * @return array
	 */
	public function all(): array {
		$query = $this->setQuery()->getQuery();
		try {
			return $query->execute();
		} catch (Doctrine\ORM\Query\QueryException $e) {
			return [];
		}
	}
}