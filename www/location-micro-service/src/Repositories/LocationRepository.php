<?php
namespace IDea\Repositories;

use Doctrine\ORM\EntityRepository;
use Doctrine\Persistence\Mapping\ClassMetadata;
use Doctrine\ORM\EntityManagerInterface;
use IDea\Entities\Location as Location;
use Doctrine\ORM\QueryBuilder;
use IDea\Core\Annotations\Readers\ApiReader;
use IDea\Core\Http\Request\Request;
use IDea\Kernel;

class LocationRepository extends EntityRepository
{
    /**
     * Instance of the current Request
     * @var Request
     */
    private $request;
    
    public function __construct(EntityManagerInterface $em, ClassMetadata $class){
        parent::__construct($em, $class);
        
        $this->request = Kernel::create()->getRequest();
    }
    
    /**
     * Query database against location beginning with partial content
     * @param string $partial
     * @return array
     */
    public function fromLocationName(string $partial): array {
        $queryBuilder = $this->locationQuery()
            ->where('l.name LIKE :partial')
            ->setFirstResult(0)
            ->setMaxResults(20)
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
     * Sets the query prototype
     * @return QueryBuilder
     */
    private function locationQuery(): QueryBuilder {
        $queryBuilder = $this->_em->createQueryBuilder('l');
        
        // Read API annotations
        $apiReader = new ApiReader(Location::class);
        $annotations = $apiReader->read()->getPropertyAnnotations();
        
        // Create the select string from annotations
        foreach ($annotations as $property => $annotation) {
            if ($annotation !== null) {
                if (in_array($this->request->getRequestMethod(), $annotation->methods)) {
                    if (in_array($this->request->getMatchingRoute()["name"], $annotation->routes)) {
                        $queryBuilder->addSelect('l.' . $property);
                    }
                }
            }
        }
        
        $queryBuilder
            ->from(Location::class, 'l')
            ->orderBy('l.name');
        
        return $queryBuilder;
        
    }
    
}