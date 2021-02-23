<?php

namespace Ctb\Repositories;

use Ctb\Entities\Association;
use Ctb\Entities\Domaine;
use Ctb\Entities\MotsCles;
use Doctrine\ORM\EntityRepository;
use Doctrine\Persistence\Mapping\ClassMetadata;
use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\QueryBuilder;
use Doctrine\ORM\Query\Expr\Join;
use IDea\Core\Annotations\Readers\ApiReader;
use IDea\Core\Http\Request\Request;
use Ctb\Repositories\DomaineRepository;
use Ctb\Repositories\MotsClesRepository;
use Ctb\Services\Dto\AssociationAddDto;
use Ctb\Services\Dto\AssociationUpdDto;
use IDea\Kernel;

/**
 * @method Association|null find($id, $lockMode = null, $lockVersion = null)
 * @method Association|null findOneBy(array $criteria, array $orderBy = null)
 * @method Association[]    findAll()
 * @method Association[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class AssociationRepository extends EntityRepository
{
    /**
     * Instance of the current Request
     * @var Request
     */
    private $request;
    
    public function __construct(EntityManagerInterface $em, ClassMetadata $class)
    {
        parent::__construct($em, $class);
        
        $this->request = Kernel::create()->getRequest();
    }
    
    /**
     * Extract short list of Association
     * @return array
     */
    public function shortList(): array {
        $results = $this->findAll();
        
        return $results;
    }
    
    /**
     * Extract short list of Association
     * @return array
     */
    public function list(string $sortOrder, int $pageIndex, int $pageSize): array {
        $results = $this->findAll();
        
        $pager = [];
        $start = $pageIndex * $pageSize;
        $stop = $start + $pageSize;
        
        if (count($results)){
            if (count($results) - $start < $pageSize) {
                $stop = count($results);
            }
            for ($i = $start; $i < $stop; $i++) {
                $pager[] = $results[$i];
            }
        }
        
        
        return $pager;
    }
    
    public function add(AssociationAddDto $dto): Association {
       
        $domaine = $dto->getDomaine();
        
        $association = $dto->getAssociation();
        
        $mainContact = $dto->getMainContact();
        
        $associationContact = $dto->getAssociationContact();
        
        $keywords = $dto->getKeywords();
        
        $cotisations = $dto->getCotisations();
        
        $association->setDomaine($domaine);
        
        $domaine->addAssociation($association);
        
        $mainContact->setAssociation($association);
        $associationContact->setAssociation($association);
        
        $this->_em->persist($mainContact);
        $this->_em->persist($associationContact);
        
        $association->addContact($mainContact);
        $association->addContact($associationContact);
        
        foreach ($keywords as $keyword) {
            if (!$keyword->getId()) {
                $this->_em->persist($keyword);
            }
            
            $keyword->addAssociation($association);
            $association->addMotsCle($keyword);
        }
        
        $this->_em->persist($association);
        
        // Cotisations persistence
        foreach ($cotisations as $cotisation) {
            $annee = $cotisation->getAnneeCotisation();
            if (!$annee->getId()) {
                $this->_em->persist($annee);
            }
            $this->_em->persist($cotisation);
        }
        
        // Flush datas
        $this->_em->flush();
        
        
        return $association;
    }
    
    public function update(AssociationUpdDto $dto): Association {
        
        $domaine = $dto->getDomaine();
        
        $association = $dto->getAssociation();

        
        $keywords = $dto->getKeywords();
        
        $cotisations = $dto->getCotisations();
        
        $association->setDomaine($domaine);
        
        $domaine->addAssociation($association);
        
        
        foreach ($keywords as $keyword) {
            if (!$keyword->getId()) {
                $this->_em->persist($keyword);
            }
            
            $keyword->addAssociation($association);
            $association->addMotsCle($keyword);
        }
        
        $this->_em->persist($association);
        
        // Cotisations persistence
        foreach ($cotisations as $cotisation) {
            $annee = $cotisation->getAnneeCotisation();
            if (!$annee->getId()) {
                $this->_em->persist($annee);
            }
            $this->_em->persist($cotisation);
        }
        
        // Flush datas
        $this->_em->flush();
        
        
        return $association;
    }
    
    public function hasDependency(string $childColName, int $id): bool {
        $queryStatement = "SELECT b FROM \Ctb\Entities\Association a JOIN a." . $childColName . " c WHERE c.id = :id";
        
        $query = $this->_em->createQuery($queryStatement);
        $query->setParameter('id', $id);
        
        if ($query->getResult()) {
            return true;
        }
        return false;
        
    }
    
    /**
     * Define main columns to return according api definition
     * @param QueryBuilder $queryBuilder
     * @return QueryBuilder
     */
    private function addAssociationCols(QueryBuilder $queryBuilder): QueryBuilder {
        // Read API annotations
        $apiReader = new ApiReader(Association::class);
        $annotations = $apiReader->read()->getPropertyAnnotations();
        
        // Create the select string from annotations
        foreach ($annotations as $property => $annotation) {
            if ($annotation !== null) {
                if ($this->request->getMatchingRoute()->check($annotation)) {
                    $queryBuilder->addSelect('a.' . $property);
                }
            }
        }
        return $queryBuilder;
    }
    
    /**
     * Define main columns to return according api definition
     * @param QueryBuilder $queryBuilder
     * @return QueryBuilder
     */
    private function addDomaineCols(QueryBuilder $queryBuilder): QueryBuilder {
        // Read API annotations
        $apiReader = new ApiReader(Domaine::class);
        $annotations = $apiReader->read()->getPropertyAnnotations();
        
        // Create the select string from annotations
        foreach ($annotations as $property => $annotation) {
            if ($annotation !== null) {
                if ($this->request->getMatchingRoute()->check($annotation)) {
                    $queryBuilder->addSelect('d.' . $property);
                }
            }
        }
        return $queryBuilder;
    }
}
