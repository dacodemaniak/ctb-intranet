<?php
namespace Ctb\Services;

use IDea\Core\ORM\EntityManager as EntityManager;
use Ctb\Entities\Contact;
use Ctb\Services\Dto\ContactDto;

class ContactService {

    /**
     * Global Doctrine Entity Manager (persistence and more...)
     * @var Doctrine\ORM\EntityManager
     */
    private $entityManager;
    
    /**
     * Contact repository (interface between physical database and our own logic)
     * @var \Ctb\Repositories\ContactRepository
     */
    private $repository;
    
    /**
     * Data Transformation Service for Associations (auto injected)
     * @var ContactDto
     */
    private $dto;
    
    public function __construct(ContactDto $dto) {
        $this->entityManager = EntityManager::getEntityManager()->getManager();
        $this->repository = EntityManager::getEntityManager()->getRepository(Contact::class);
    }
    
    /**
     * Get a complete list of contact from Association id
     * @param int $id
     * @return array
     */
    public function byAssociationId(int $id): array {
        $results = $this->repository->fromAssociation($id);
        
        return $this->dto->transform($results);
    }
}

