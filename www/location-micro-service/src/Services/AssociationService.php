<?php
namespace Ctb\Services;

/**
 * @name AssociationService
 * @author IDea Factory (jean-luc.a@ideafactory.fr) - Sept. 2020
 * @version 1.0.0
 * @category Services
 * @namespace IDea\Services
 *  Service provider for Association Repository
 */

use IDea\Core\ORM\EntityManager as EntityManager;
use Ctb\Entities\Association;
use Ctb\Services\Dto\AssociationDto;
use Ctb\Services\Dto\AssociationAddDto;
use IDea\Kernel;
use Ctb\Entities\MotsCles;
use Ctb\Services\Dto\AssociationUpdDto;
use Ctb\Entities\Domaine;
use Ctb\Services\Facade\AssociationExtractFacade;

class AssociationService {
    /**
     * Global Doctrine Entity Manager (persistence and more...)
     * @var \Doctrine\ORM\EntityManager
     */
    private $entityManager;
    
    /**
     * Domaine repository (interface between physical database and our own logic)
     * @var \Ctb\Repositories\DomaineRepository
     */
    private $repository;
    
    /**
     * Data Transformation Service for Associations (auto injected)
     * @var AssociationDto
     */
    private $dto;
    
    public function __construct(AssociationDto $dto){
        $this->entityManager = EntityManager::getEntityManager()->getManager();
        $this->repository = EntityManager::getEntityManager()->getRepository(Association::class);
    }
    
    /**
     * Get Association list with few columns
     * Deserialize results according Api annotations
     * @return array
     */
    public function shortList(): array {
        $results = $this->repository->shortList();
        
        
        // Deserialize results according Api settings
        if (count($results)) {
            return $this->dto->transform($results);
        }
        
        return $results;
    }
    
    /**
     * Get Association list with few columns
     * Deserialize results according Api annotations
     * @return array
     */
    public function list(string $sortOrder, int $pageIndex, int $pageSize): array {
        $results = $this->repository->list($sortOrder, $pageIndex, $pageSize);
        
        // Deserialize results according Api settings
        if (count($results)) {
            return $this->dto->transform($results);
        }
        
        return $results;
    }
    
    /**
     * Get a complete Association from its "id"
     * @param int $id
     * @return array
     */
    public function byId(int $id): array {
        $results = $this->repository->find($id);
        
        return $this->dto->transform($results);
    }
    
    public function entityById(int $id): Association {
        return $this->repository->find($id);
    }
    
    public function byDomaine(Domaine $domaine): bool {
        $associations = $this->repository->findBy(
            ['domaine' => $domaine]
        );
        
        return count($associations) ? true : false;
    }
    
    public function byKeywords(string $keyword): array {
        $results = $this->repository->shortList();
        
        $founded = [];
        
        // Loop over all associations to find keywords in :
        //  - nom,
        //  - objet,
        //  - Mots-clés
        foreach ($results as $association) {
            $found = false;
            
            if (stripos($association->getNom(), $keyword) !== false) {
                $found = true;
            }
            
            if (stripos($association->getSigle(), $keyword) !== false) {
                $found = true;
            }
            
            if (stripos($association->getObjet(), $keyword) !== false) {
                $found = true;
            }
            
            foreach ($association->getMotsCles() as $motcle) {
                if (stripos($motcle->getMotCle(), $keyword)) {
                    $found = true;
                }
            }
            
            if ($found) {
                $founded[] = ['id' => $association->getId()];
            }
        }
        return $founded;
    }
    
    /**
     * Removes a keyword instance from the Association keywords list
     * 
     * @return array
     */
    public function removeKeyword(\Ctb\Services\Dto\AssociationKeywordDto $dto): array {
        
        $association = $dto->getAssociation();
        $keyword = $dto->getKeyword();
        
        if ($association && $keyword) {
            $association->removeMotsCle($keyword);
            EntityManager::getEntityManager()->getManager()->persist($association);
            EntityManager::getEntityManager()->getManager()->flush();
            return [
                'content' => ['message' => 'Keyword was removed from Association keywords list'],
                'status' => 200
            ];
        }
        return [
            'content' => ['message' => 'Association or Keyword was not found'],
            'status' => 404
        ];
    }
    
    public function save(AssociationAddDto $dto): array {
        
        
        $results = $this->repository->add($dto);
        
        
        return $this->dto->transform($results);
    }
    
    public function update(AssociationUpdDto $dto): array {
        $results = $this->repository->update($dto);
        
        
        return $this->dto->transform($results);
    }
    
    public function remove(int $id): array {
        return $this->repository->remove($id); 
    }
    
    public function removeCotisations(int $id, array $cotisations): void {
        $association = $this->repository->find($id);
        
        foreach ($cotisations as $cotisation) {
            $association->removeCotisation($cotisation);
            $this->entityManager->remove($cotisation);
        }
        $this->entityManager->persist($association);
        
        $this->entityManager->flush();
        
    }
    
    public function createFile(array $associations): string {
        $datas = [];
        
        foreach ($associations as $id) {
            $datas[] = $this->dto->transform($this->entityManager->find(Association::class, $id));
        }
        
        $facade = new AssociationExtractFacade($datas);
        
        $result = $facade->process();
        
        $fileContent = '';
        $fieldSep = ";";
        $rowSep = "\r\n";
        
        
        foreach ($result as $row) {
            $fileContent .= implode($fieldSep, $row) . $rowSep;
        }
        return $fileContent;
    }
}

