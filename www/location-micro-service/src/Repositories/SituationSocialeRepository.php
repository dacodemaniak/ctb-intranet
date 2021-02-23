<?php
namespace Ctb\Repositories;

use Doctrine\Persistence\Mapping\ClassMetadata;
use Doctrine\ORM\EntityManagerInterface;
use IDea\Core\ORM\Repository\CommonRepository;

use Ctb\Entities\SituationSociale;

class SituationSocialeRepository extends CommonRepository {
	public function __construct(EntityManagerInterface $em, ClassMetadata $class) {
		parent::__construct($em, $class);

		$this->class = SituationSociale::class;
		$this->alias = 'ss';
	}

	/**
	 * Returns all of SituationSociale
	 * @return array
	 */
	public function all(): array {
		$query = $this->setQuery()->getQuery();
		try {
			return $query->execute();
		} catch (\Doctrine\ORM\Query\QueryException $e) {
			return [];
		}
	}
	
	public function byCode(string $code): array {
	    return $this->findBy(['code' => $code]);
	}
}