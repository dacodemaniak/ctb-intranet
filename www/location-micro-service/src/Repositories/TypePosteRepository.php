<?php

namespace Ctb\Repositories;


use Doctrine\Persistence\Mapping\ClassMetadata;
use Doctrine\ORM\EntityManagerInterface;

use IDea\Core\ORM\Repository\CommonRepository;

use Ctb\Entities\TypePoste;

/**
 * @method TypePoste|null find($id, $lockMode = null, $lockVersion = null)
 * @method TypePoste|null findOneBy(array $criteria, array $orderBy = null)
 * @method TypePoste[]    findAll()
 * @method TypePoste[]    findBy(array $criteria, array $orderBy = null, $limit = null, $offset = null)
 */
class TypePosteRepository extends CommonRepository {

    
    
    public function __construct(EntityManagerInterface $em, ClassMetadata $class)
    {
        parent::__construct($em, $class);
        
        $this->class = TypePoste::class;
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
            echo $e->getMessage();
            return [];
        }
    }
    
    public function byCode(string $code): array {
        return $this->findBy(['code' => $code]);
    }
    
}
