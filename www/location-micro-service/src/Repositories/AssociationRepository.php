<?php

namespace Ctb\Repositories;

use ReallySimpleJWT\Token;


use Doctrine\ORM\EntityRepository;
use Doctrine\Persistence\Mapping\ClassMetadata;
use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\QueryBuilder;
use Doctrine\ORM\Query\Expr\Join;

use IDea\Kernel;
use IDea\Core\Annotations\Readers\ApiReader;
use IDea\Core\Http\Request\Request;
use IDea\Core\Config\Environment;

use Ctb\Repositories\DomaineRepository;
use Ctb\Repositories\MotsClesRepository;
use Ctb\Services\Dto\AssociationAddDto;
use Ctb\Services\Dto\AssociationUpdDto;
use Ctb\Entities\Association;
use Ctb\Entities\Domaine;
use Ctb\Entities\MotsCles;
use Ctb\Entities\User;
use Doctrine\ORM\ORMInvalidArgumentException;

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
    
    public function __construct(EntityManagerInterface $em, ClassMetadata $class) {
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
        $authorization = $this->request->header->get('Authorization');
        
        if ($authorization !== null) {
            
            $token = explode(' ', $this->request->header->get('Authorization'))[1];
            // Retreive id from token
            new Environment();
            $payload = Token::getPayLoad($token, $_ENV['TOKEN_SECRET']);
            
            $userRepository = $this->_em->getRepository(User::class);
            $user = $userRepository->find($payload['user_id']);
            
            if ($user->getAssociation() === null) {
                $results = $this->findAll();
            } else {
                $results = [$this->find($user->getAssociation()->getId())];
            }
            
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
        return [];
    }
    
    public function add(AssociationAddDto $dto): Association {
       
        $domaine = $dto->getDomaine();
        
        $association = $dto->getAssociation();
        
        $contacts = $dto->getContacts();
        
        $adresses = $dto->getAdresses();
        
        $keywords = $dto->getKeywords();
        
        $cotisations = $dto->getCotisations();
        
        $association->setDomaine($domaine);
        
        $domaine->addAssociation($association);
        
        
        foreach ($contacts as $contact) {
            if (!$contact->getId()) {
                $this->_em->persist($contact);
            }
            $contact->setAssociation($association);
            $association->addContact($contact);
        }
        
        foreach ($adresses as $adresse) {
            if (!$adresse->getId()) {
                $this->_em->persist($adresse);
            }
            $adresse->setAssociation($association);
            $association->addAdresse($adresse);
        }
        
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
    
    public function remove(int $id): array {
        $entity = $this->find($id);
        
        if ($entity === null) {
            return [
                'message' => 'Association with id : ' . $id . ' was not found',
                'status' => 404
            ];
        }
        
        if ($entity->getPostes()->count() > 0) {
            return [
                'message' => 'Postes are attached to this association. Please remove Postes before to remove it',
                'status' => 403
            ];
        }
        
        try {
            $contacts = $entity->getContacts();
            foreach ($contacts as $contact) {
                $this->_em->remove($contact);
                $entity->removeContact($contact);
            }
            $adresses = $entity->getAdresses();
            foreach ($adresses as $adresse) {
                $this->_em->remove($adresse);
                $entity->removeAdresse($adresse);
            }
            $cotisations = $entity->getCotisations();
            foreach ($cotisations as $cotisation) {
                $this->_em->remove($cotisation);
                $entity->removeCotisation($cotisation);
            }
            $this->_em->remove($entity);
            $this->_em->flush();
        } catch(ORMInvalidArgumentException $e) {
            return [
                'message' => $e->getMessage(),
                'status' => 520
            ];
        } catch (\Doctrine\ORM\ORMException $e) {
            return [
                'message' => $e->getMessage(),
                'status' => 520
            ];
        }
        
        
        
        return [
            'message' => 'Association was deleted',
            'status' => 200
        ];
    }
    
    public function hasDependency(string $childColName, int $id): bool {
        $queryStatement = "SELECT a FROM \Ctb\Entities\Association a JOIN a." . $childColName . " c WHERE c.id = :id";
        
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
