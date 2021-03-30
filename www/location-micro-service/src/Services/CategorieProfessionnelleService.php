<?php
namespace Ctb\Services;

use IDea\Core\ORM\EntityManager as EntityManager;
use Ctb\Entities\CategorieProfessionnelle;

class CategorieProfessionnelleService {
	/**
	 * Global Doctrine Entity Manager (persistence and more...)
	 * @var \Doctrine\ORM\EntityManager
	 */
	private $entityManager;
	/**
	 * CategorieProfessionnelle repository (interface between physical database and our own logic)
	 * @var \Ctb\Repositories\CategorieProfessionnelleRepository
	 */
	private $repository;
	
	public function __construct() {
		$this->entityManager = EntityManager::getEntityManager()->getManager();
		$this->repository = $this->entityManager->getRepository(CategorieProfessionnelle::class);
	}

	/**
	 * Returns all of CategorieProfessionnelle
	 * @return array
	 */
	public function all(): array {
		return $this->repository->all();
	}
	
	public function one(int $id): CategorieProfessionnelle {
	    return $this->repository->find($id);
	}
	
	public function byCode(string $code): array {
	    return $this->repository->byCode($code);
	}
	
	public function toggleStatus(int $id): CategorieProfessionnelle {
	    $entity = $this->repository->find($id);
	    $entity->setIsActive(!$entity->getIsActive());
	    $this->save($entity);
	    $this->commit();
	    
	    return $entity;
	}
	
	/**
	 * Insert or update an entity
	 *
	 * @param CategorieProfessionnelle $entity
	 */
	public function save(CategorieProfessionnelle $entity): ?CategorieProfessionnelle {
	    $this->entityManager->persist($entity);
	    return $entity;
	}
	
	/**
	 * Commit the transaction
	 */
	public function commit() {
	    $this->entityManager->flush();
	}
}