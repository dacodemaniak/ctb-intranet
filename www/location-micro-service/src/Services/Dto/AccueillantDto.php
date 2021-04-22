<?php
namespace Ctb\Services\Dto;

use IDea\Core\Annotations\Readers\ApiReader;
use IDea\Core\Helpers\ArrayHelper\ArrayHelper;
use IDea\Core\ORM\EntityManager as EntityManager;

use Ctb\Services\Dto\Interfaces\Deletable;


final class AccueillantDto extends Dto {

    
    private $entityManager;
    
    public function __construct() {
        parent::__construct();
        $this->entityManager = EntityManager::getEntityManager()->getManager();
    }
    
    
    public function transform($dataset, $entity=null): array {
        return parent::transform($dataset, $entity);
    }

}

