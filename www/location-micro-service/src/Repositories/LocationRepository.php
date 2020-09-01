<?php
namespace IDea\Repositories;

use Doctrine\ORM\EntityRepository;
use Doctrine\Persistence\Mapping\ClassMetadata;
use Doctrine\ORM\EntityManagerInterface;
use IDea\Entities\Location as Location;
use Doctrine\ORM\QueryBuilder;

class LocationRepository extends EntityRepository
{
    
    public function __construct(EntityManagerInterface $em, ClassMetadata $class){
        parent::__construct($em, $class);
    }
    
    /**
     * Query database against location beginning with partial content
     * @param string $partial
     * @return array
     */
    public function fromLocationName(string $partial): array {
        $queryBuilder = $this->locationQuery()
            ->where('l.name LIKE :partial')
            ->setParameter('partial', '%' . $partial . '%');
        
        $query = $queryBuilder->getQuery();
        
        try {
            return $query->execute();
        } catch (Doctrine\ORM\Query\QueryException $e) {
            return [];
        }    
    }
    
    /**
     * Gets the 5 last gamers from the database
     * @return array
    */ 
    public function fromZipCode(string $zipCode): array {
        $queryBuilder = $this->locationQuery()
            ->where('l.zipCode = :zipCode')
            ->setParameter('zipCode', $zipCode);
        
        $query = $queryBuilder->getQuery();
        
        try {
            return $query->execute();
        } catch (Doctrine\ORM\Query\QueryException $e) {
            return [];
        }   
    }
    
    /**
     * Sets the query prototype to return name and zipCode
     * @return QueryBuilder
     */
    private function locationQuery(): QueryBuilder {
        $queryBuilder = $this->_em->createQueryBuilder('l');
        
        $queryBuilder
            ->select('l.name, l.zipCode')
            ->from(Location::class, 'l')
            ->orderBy('l.name')
            ->setFirstResult(0)
            ->setMaxResults(20);
        
        return $queryBuilder;
        
    }
    
}