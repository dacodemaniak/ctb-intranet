<?php
namespace IDea\Core\ORM\Repository;

use Doctrine\ORM\EntityRepository;
use Doctrine\Persistence\Mapping\ClassMetadata;
use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\QueryBuilder;

use IDea\Core\Http\Request\Request;
use IDea\Kernel;
use IDea\Core\Annotations\Readers\ApiReader;

abstract class CommonRepository extends EntityRepository
{

    /**
     * Instance of the current Request
     * @var Request
     */
    protected $request;
    
    /**
     * Current class
     * @var string
     */
    protected $class;
    
    /**
     * Query table Alias
     * @var string
     */
    protected $alias;
    
    public function __construct(EntityManagerInterface $em, ClassMetadata $class)
    {
        parent::__construct($em, $class);
        
        $this->request = Kernel::create()->getRequest();
    }
    
    /**
     * Sets the query prototype to return name and zipCode
     * @return QueryBuilder
     */
    protected function setQuery(): QueryBuilder {
        $queryBuilder = $this->_em->createQueryBuilder($this->alias);
        
        // Read API annotations
        $apiReader = new ApiReader($this->class);
        $annotations = $apiReader->read()->getPropertyAnnotations();
        
        // Create the select string from annotations
        foreach ($annotations as $property => $annotation) {
            if ($annotation !== null) {
                if ($this->request->getMatchingRoute()->check($annotation)) {
                    $queryBuilder->addSelect($this->alias . '.' . $property);
                }
            }
        }
        $queryBuilder
        ->from($this->class, $this->alias)
        ->orderBy($this->alias . '.code');
        
        
        return $queryBuilder;
        
    }
    
    public function byCode(string $code): array {
        return $this->findBy(['code' => $code]);
    }
}

