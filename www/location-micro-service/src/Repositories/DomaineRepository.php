<?php

namespace Ctb\Repositories;

use Doctrine\Persistence\Mapping\ClassMetadata;
use Doctrine\ORM\EntityManagerInterface;

use IDea\Core\ORM\Repository\CommonRepository;

use Ctb\Entities\Domaine;



/**
 * @method Domaine|null find($id, $lockMode = null, $lockVersion = null)
 * @method Domaine|null findOneBy(array $criteria, array $orderBy = null)
 * @method Domaine[]    findAll()
 * @method Domaine[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class DomaineRepository extends CommonRepository
{

    
    public function __construct(EntityManagerInterface $em, ClassMetadata $class) {
        parent::__construct($em, $class);
        
        $this->class = Domaine::class;
        $this->alias = 'd';
    }
    
    /**
     * Returns all of Domaine
     * @return array
     */
    public function all(): array {
        $query = $this->setQuery()->getQuery();
        
        try {
            return $query->execute();
        } catch (\Doctrine\ORM\Query\QueryException $e) {
            return [];
        }
    }
    
    public function byCode(string $code): array {
        return $this->findBy(['code' => $code]);
    }
    
    /**
     * Query database against domaine beginning with partial content
     * @param string $partial
     * @return array
     */
    public function fromName(string $partial): array {
        $queryBuilder = $this->setQuery()
        ->where('d.libelle LIKE :partial')
        ->setParameter('partial', '%' . $partial . '%')
        ->setFirstResult(0)
        ->setMaxResults(20);
        
        $query = $queryBuilder->getQuery();
        
        try {
            return $query->execute();
        } catch (\Doctrine\ORM\Query\QueryException $e) {
            return [];
        }
    }
    
    /**
     * Get the domain with the given code
     * @param string $partial
     * @return array
     */
    public function fromCode(string $partial): array {
        $queryBuilder = $this->setQuery()
        ->where('d.code = :partial')
        ->setParameter('partial', $partial);
        
        $query = $queryBuilder->getQuery();
        
        try {
            return $query->execute();
        } catch (\Doctrine\ORM\Query\QueryException $e) {
            return [];
        }
    }
}
