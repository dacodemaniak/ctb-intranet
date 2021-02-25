<?php

namespace Ctb\Repositories;



use Doctrine\Persistence\Mapping\ClassMetadata;
use Doctrine\ORM\EntityManagerInterface;

use IDea\Core\ORM\Repository\CommonRepository;

use Ctb\Entities\ModeBenevolat;

/**
 * @method ModeBenevolat|null find($id, $lockMode = null, $lockVersion = null)
 * @method ModeBenevolat|null findOneBy(array $criteria, array $orderBy = null)
 * @method ModeBenevolat[]    findAll()
 * @method ModeBenevolat[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class ModeBenevolatRepository extends CommonRepository
{
    
    public function __construct(EntityManagerInterface $em, ClassMetadata $class)
    {
        parent::__construct($em, $class);
        
        $this->class = ModeBenevolat::class;
        $this->alias = 'mb';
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
}
