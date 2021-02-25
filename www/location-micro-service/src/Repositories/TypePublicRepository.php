<?php

namespace Ctb\Repositories;


use Doctrine\Persistence\Mapping\ClassMetadata;
use Doctrine\ORM\EntityManagerInterface;

use IDea\Core\ORM\Repository\CommonRepository;

use Ctb\Entities\TypePublic;
/**
 * @method TypePublic|null find($id, $lockMode = null, $lockVersion = null)
 * @method TypePublic|null findOneBy(array $criteria, array $orderBy = null)
 * @method TypePublic[]    findAll()
 * @method TypePublic[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class TypePublicRepository extends CommonRepository
{
    
    public function __construct(EntityManagerInterface $em, ClassMetadata $class)
    {
        parent::__construct($em, $class);
        
        
        $this->class = TypePublic::class;
        $this->alias = 'tp';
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
