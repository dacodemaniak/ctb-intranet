<?php
namespace Ctb\Services;

use IDea\Core\ORM\EntityManager as EntityManager;
use Ctb\Entities\SituationSociale;
class SituationSocialeService {
	/**
	 * Global Doctrine Entity Manager (persistence and more...)
	 * @var \Doctrine\ORM\EntityManager
	 */
	private $entityManager;
	/**
	 * SituationSociale repository (interface between physical database and our own logic)
	 * @var \Ctb\Repositories\SituationSocialeRepository
	 */
	private $repository;
	public function __construct() {
		$this->entityManager = EntityManager::getEntityManager()->getManager();
		$this->repository = $this->entityManager->getRepository(SituationSociale::class);
	}

	/**
	 * Returns all of SituationSociale
	 * @return array
	 */
	public function all(): array {
		return $this->repository->all();
	}
	
	public function one(int $id): SituationSociale {
	    return $this->repository->find($id);
	}
	
	public function byCode(string $code): array {
	    return $this->repository->byCode($code);
	}
	
	public function toggleStatus(int $id): SituationSociale {
	    $entity = $this->repository->find($id);
	    $entity->setIsActive(!$entity->getIsActive());
	    $this->save($entity);
	    $this->commit();
	    
	    return $entity;
	}
	
	/**
	 * Insert or update an entity
	 *
	 * @param SituationSociale $entity
	 */
	public function save(SituationSociale $entity) {
	    $this->entityManager->persist($entity);
	}
	
	/**
	 * Commit the transaction
	 */
	public function commit() {
	    $this->entityManager->flush();
	}
}