<?php
namespace Ctb\Services;
use IDea\Core\ORM\EntityManager as EntityManager;
use Ctb\Entities\Prescripteur;
class PrescripteurService {
	/**
	 * Global Doctrine Entity Manager (persistence and more...)
	 * @var \Doctrine\ORM\EntityManager
	 */
	private $entityManager;

	/**
	 * Prescripteur repository (interface between physical database and our own logic)
	 * @var \Ctb\Repositories\PrescripteurRepository
	 */
	private $repository;

	public function __construct() {
		$this->entityManager = EntityManager::getEntityManager()->getManager();
		$this->repository = $this->entityManager->getRepository(Prescripteur::class);
	}

	/**
	 * Returns all of Prescripteur
	 * @return array
	 */
	public function all(): array {
		return $this->repository->all();
	}
	
	public function one(int $id): Prescripteur {
	    return $this->repository->find($id);
	}
	
	public function byCode(string $code): array {
	    return $this->repository->byCode($code);
	}
	
	public function toggleStatus(int $id): Prescripteur {
	    $entity = $this->repository->find($id);
	    $entity->setIsActive(!$entity->getIsActive());
	    $this->save($entity);
	    $this->commit();
	    
	    return $entity;
	}
	
	/**
	 * Insert or update an Prescripteurentity
	 *
	 * @param Prescripteur$entity
	*/
	public function save(Prescripteur $entity) {
		$this->entityManager->persist($entity);
	}

	/**
	 * Commit the transaction
	 */
	public function commit() {
		$this->entityManager->flush();
	}
}