<?php

namespace IDea\Repositories;

use IDea\Entities\Association;
use IDea\Entities\Domaine;
use IDea\Entities\MotsCles;
use Doctrine\ORM\EntityRepository;
use Doctrine\Persistence\Mapping\ClassMetadata;
use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\QueryBuilder;
use Doctrine\ORM\Query\Expr\Join;
use IDea\Core\Annotations\Readers\ApiReader;
use IDea\Core\Http\Request\Request;
use IDea\Repositories\DomaineRepository;
use IDea\Repositories\MotsClesRepository;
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
    
    public function add(array $entities): Association {
        $domaineRepository = $this->_em->getRepository(Domaine::class);
        $domaine = $domaineRepository->find($entities['domaine']['id']);
        
        $association = $entities['association'];
        $mainContact = $entities['mainContact'];
        $associationContact = $entities['associationContact'];
        $keywords = $entities['keywords'];
        
        
        $association->setDomaine($domaine);
        
        $domaine->addAssociation($association);
        
        $mainContact->setAssociation($association);
        $associationContact->setAssociation($association);
        
        $this->_em->persist($mainContact);
        $this->_em->persist($associationContact);
        
        $association->addContact($mainContact);
        $association->addContact($associationContact);
        
        foreach ($keywords as $keyword) {
            if (array_key_exists('id', $keyword)) {
                $motCle = $this->_em->getRepository(MotsCles::class)->find($keyword['id']);
            } else {
                $motCle = new MotsCles();
                $motCle->setMotCle($keyword['motCle']);
                $this->_em->persist($motCle);
            }
            
            $motCle->addAssociation($association);
            $association->addMotsCle($motCle);
        }
        
        $this->_em->persist($association);
        
        // Flush datas
        $this->_em->flush();
        
        return $association;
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
                if (in_array($this->request->getRequestMethod(), $annotation->methods)) {
                    if (in_array($this->request->getMatchingRoute()["name"], $annotation->routes)) {
                        $queryBuilder->addSelect('a.' . $property);
                    }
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
                if (in_array($this->request->getRequestMethod(), $annotation->methods)) {
                    if (in_array($this->request->getMatchingRoute()["name"], $annotation->routes)) {
                        $queryBuilder->addSelect('d.' . $property);
                    }
                }
            }
        }
        return $queryBuilder;
    }
}
