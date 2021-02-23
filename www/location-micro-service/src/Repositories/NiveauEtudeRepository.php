<?php
namespace Ctb\Repositories;
use Doctrine\Persistence\Mapping\ClassMetadata;
use Doctrine\ORM\EntityManagerInterface;
use IDea\Core\ORM\Repository\CommonRepository;
use Ctb\Entities\NiveauEtude;
class NiveauEtudeRepository extends CommonRepository {
	public function __construct(EntityManagerInterface $em, ClassMetadata $class) {
		parent::__construct($em, $class);

		$this->class = NiveauEtude::class;
		$this->alias = 'ne';
	}

	/**
	 * Returns all of NiveauEtude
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
	
	public function byCode(string $code): array {
	    return $this->findBy(['code' => $code]);
	}
}