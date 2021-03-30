<?php
namespace Ctb\Services;

use IDea\Core\ORM\EntityManager as EntityManager;
use Ctb\Entities\NiveauEtude;

class NiveauEtudeService {
	/**
	 * Global Doctrine Entity Manager (persistence and more...)
	 * @var \Doctrine\ORM\EntityManager
	 */
	private $entityManager;
	/**
	 * NiveauEtude repository (interface between physical database and our own logic)
	 * @var \Ctb\Repositories\NiveauEtudeRepository
	 */
	private $repository;
	
	public function __construct() {
		$this->entityManager = EntityManager::getEntityManager()->getManager();
		$this->repository = $this->entityManager->getRepository(NiveauEtude::class);
	}

	/**
	 * Returns all of NiveauEtude
	 * @return array
	 */
	public function all(): array {
		return $this->repository->all();
	}
	
	public function one(int $id): NiveauEtude {
	    return $this->repository->find($id);
	}
	
	public function byCode(string $code): array {
	    return $this->repository->byCode($code);
	}
	
	public function toggleStatus(int $id): NiveauEtude {
	    $entity = $this->repository->find($id);
	    $entity->setIsActive(!$entity->getIsActive());
	    $this->save($entity);
	    $this->commit();
	    
	    return $entity;
	}
	
	/**
	 * Insert or update an entity
	 *
	 * @param NiveauEtude $entity
	 */
	public function save(NiveauEtude $entity) {
	    $this->entityManager->persist($entity);
	}
	
	/**
	 * Commit the transaction
	 */
	public function commit() {
	    $this->entityManager->flush();
	}
}