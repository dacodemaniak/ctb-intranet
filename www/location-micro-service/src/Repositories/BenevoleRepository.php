<?php
namespace Ctb\Repositories;

use Ctb\Entities\Benevole;
use Doctrine\ORM\EntityManagerInterface;
use Doctrine\ORM\EntityRepository;
use Doctrine\Persistence\Mapping\ClassMetadata;
use IDea\Core\Http\Request\Request;
use IDea\Kernel;
use Ctb\Services\Dto\BenevoleAddDto;
use Ctb\Entities\Orientation;
use Ctb\Services\Dto\BenevoleUpdDto;
use Ctb\Traits\MailTrait;

class BenevoleRepository extends EntityRepository {

    use MailTrait;
    
    /**
     * Instance of the current Request
     * @var Request
     */
    private $request;
    
    public function __construct(EntityManagerInterface $em, ClassMetadata $class) {
        parent::__construct($em, $class);
        
        $this->request = Kernel::create()->getRequest();
    }
    
    public function hasDependency(string $childColName, int $id): bool {
        $queryStatement = "SELECT b FROM \Ctb\Entities\Benevole b JOIN b." . $childColName . " c WHERE c.id = :id";
        
        $query = $this->_em->createQuery($queryStatement);
        $query->setParameter('id', $id);
        
        if ($query->getResult()) {
            return true;
        }
        return false;
        
    }
    
    public function all(): array {
        return $this->findAll();    
    }
    
    public function one(int $id): Benevole {
        return $this->find($id);    
    }
    
    public function addOrientation(array $dto): array {
        $orientation = $dto['orientation'];
        $benevole = $dto['benevole'];
        $poste = $dto['poste'];
        
        try {
            $this->_em->persist($orientation);
            $this->_em->flush();
            
            $benevole->addOrientation($orientation);
            
            $this->_em->flush();
            
            // Send both mails : Bénévole and Association
            $this->sendOrientation($orientation);
            
            return [
                'message' => ['message' => 'Orientation was added'],
                'status' => 200
            ];

        } catch (\Doctrine\ORM\ORMInvalidArgumentException $e) {
            return [
                'message' => ['message' => $e->getMessage()],
                'status' => 400
            ];
        } catch (\Doctrine\ORM\ORMException $e) {
            return [
                'message' => ['message' => $e->getMessage()],
                'status' => 400
            ];
        }
        
    }
    
    public function add(BenevoleAddDto $dto) {
        $entities = $dto->dto();
        // Save the Benevole entity...
        $benevole = $entities['benevole'];
        
        $this->_em->persist($benevole);
        $this->_em->flush();
        
        // Persisting Orientations if ever
        $postes = $entities['affectations'];
        if (count($postes)) {
            foreach ($postes as $poste) {
                $orientation = new Orientation();
                $orientation->setBenevole($benevole);
                $orientation->setPoste($poste);
                $this->_em->persist($orientation);
                $this->_em->flush();
                $benevole->addOrientation($orientation);
            }
            // Update Benevole entity
            $this->_em->persist($benevole);
            $this->_em->flush();
            
            $this->test();
        }
    }
    
    public function update(BenevoleUpdDto $dto) {
        $entities = $dto->dto();
        // Save the Benevole entity...
        $benevole = $entities['benevole'];
        
        $this->_em->persist($benevole);
        $this->_em->flush();
    }
}

