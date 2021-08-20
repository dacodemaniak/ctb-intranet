<?php
namespace Ctb\Services\Facade;

use IDea\Core\Serializer\Attribute\AttributeCollection;
use IDea\Core\Serializer\Attribute\Attribute;
use IDea\Core\Serializer\Strategies\StringAttributeValueStrategy;
use IDea\Core\Serializer\Strategies\NumberAttributeValueStrategy;
use IDea\Core\Serializer\Strategies\BooleanAttributeValueStrategy;
use IDea\Core\Serializer\Strategies\DateAttributeValueStrategy;

final class AssociationExtractFacade {
    /**
     * Association Entity datas
     * @var array
     */
    private $datas;
    
    /**
     * Collection of association attributes
     * @var array
     */
    private $associationCollection = [];
    
    /**
     * Output datas
     * @var array
     */
    private $output = [];
    
    public function __construct(array $datas) {
        $this->datas = $datas;
        
        $this->setup();
    }
    
    public function process(): array {
        $this->output[] = $this->getHeaders($this->associationCollection, []);
        
        foreach ($this->datas as $association) {
            $row = [];
            
            foreach($this->associationCollection as $attribute) {
                array_push($row, $attribute->getValue($association));
            }
            
            $this->output[] = $row;
        }
        return $this->output;
    }
    
    private function getHeaders(array $collection, array $headers): array {
        foreach($collection as $attribute) {
            if ($attribute instanceof Attribute) {
                array_push($headers, $attribute->getLabel());
            } else {
                if ($attribute->getOccurrences() != 0) {
                    for ($i = 0; $i < $attribute->getOccurrences(); $i++) {
                        $headers = $this->getHeaders($attribute->get(), $headers);
                    }
                } else {
                    $headers = $this->getHeaders($attribute->get(), $headers);
                }
            }
        }
        return $headers;
    }
    
    private function setup() {
        $attribute = new Attribute();
        $attribute->setName('nom');
        $attribute->setLabel('Nom');
        $attribute->setType(new StringAttributeValueStrategy());
        $this->associationCollection[] = $attribute;
        
        $attribute = new Attribute();
        $attribute->setName('sigle');
        $attribute->setLabel('Sigle');
        $attribute->setType(new StringAttributeValueStrategy());
        $this->associationCollection[] = $attribute;
        
        $attribute = new Attribute();
        $attribute->setName('objet');
        $attribute->setLabel('Objet');
        $attribute->setType(new StringAttributeValueStrategy());
        $this->associationCollection[] = $attribute;
        
        // Domaine
        $attribute = new AttributeCollection();
        $attribute->setName('domaine');
        
        $paramAttribute = new Attribute();
        $paramAttribute->setName('code');
        $paramAttribute->setLabel('Code Domaine');
        $attribute->add($paramAttribute);
        
        $paramAttribute = new Attribute();
        $paramAttribute->setName('libelle');
        $paramAttribute->setLabel('Domaine');
        $attribute->add($paramAttribute);
        
        $this->associationCollection[] = $attribute;
        
        $attribute = new Attribute();
        $attribute->setName('dateCreation');
        $attribute->setLabel('Date de création');
        $attribute->setType(new DateAttributeValueStrategy());
        $this->associationCollection[] = $attribute;
        
        $attribute = new Attribute();
        $attribute->setName('telephone');
        $attribute->setLabel('Téléphone');
        $attribute->setType(new StringAttributeValueStrategy());
        $this->associationCollection[] = $attribute;
        
        $attribute = new Attribute();
        $attribute->setName('email');
        $attribute->setLabel('EMail');
        $attribute->setType(new StringAttributeValueStrategy());
        $this->associationCollection[] = $attribute;
        
        $attribute = new Attribute();
        $attribute->setName('web');
        $attribute->setLabel('Site web');
        $attribute->setType(new StringAttributeValueStrategy());
        $this->associationCollection[] = $attribute;
        
        $attribute = new Attribute();
        $attribute->setName('nbSalarie');
        $attribute->setLabel('Nb Salariés');
        $attribute->setType(new NumberAttributeValueStrategy());
        $this->associationCollection[] = $attribute;
        
        $attribute = new Attribute();
        $attribute->setName('nbBenevoles');
        $attribute->setLabel('Nb Bénévoles');
        $attribute->setType(new NumberAttributeValueStrategy());
        $this->associationCollection[] = $attribute;
        
        $attribute = new Attribute();
        $attribute->setName('cotisationBenevoleDemandee');
        $attribute->setLabel('Cotisation bénévole');
        $attribute->setType(new BooleanAttributeValueStrategy());
        $this->associationCollection[] = $attribute;
        
        $attribute = new Attribute();
        $attribute->setName('montantCotisationBenevole');
        $attribute->setLabel('Montant Cotisation Bénévole');
        $attribute->setType(new NumberAttributeValueStrategy());
        $this->associationCollection[] = $attribute;
        
        $attribute = new Attribute();
        $attribute->setName('cotisationCTB');
        $attribute->setLabel('Cotisation CTB');
        $attribute->setType(new BooleanAttributeValueStrategy());
        $this->associationCollection[] = $attribute;
        
        $attribute = new Attribute();
        $attribute->setName('accepteStagiaire');
        $attribute->setLabel('Stagiaire Accepté');
        $attribute->setType(new BooleanAttributeValueStrategy());
        $this->associationCollection[] = $attribute;
        
        $attribute = new Attribute();
        $attribute->setName('participationForumAssociation');
        $attribute->setLabel('Forum des Associations');
        $attribute->setType(new BooleanAttributeValueStrategy());
        $this->associationCollection[] = $attribute;
        
        $attribute = new Attribute();
        $attribute->setName('associationPartenaire');
        $attribute->setLabel('Association partenaire');
        $attribute->setType(new BooleanAttributeValueStrategy());
        $this->associationCollection[] = $attribute;
        
        $attribute = new Attribute();
        $attribute->setName('isActive');
        $attribute->setLabel('Fiche active');
        $attribute->setType(new BooleanAttributeValueStrategy());
        $this->associationCollection[] = $attribute;
        
        $attribute = new Attribute();
        $attribute->setName('dateArchivage');
        $attribute->setLabel('Date d\'archivage');
        $attribute->setType(new DateAttributeValueStrategy());
        $this->associationCollection[] = $attribute;
        
        
        // Contacts...
        $attribute = new AttributeCollection();
        $attribute->setName('contacts');
        $attribute->setOccurrences(2);
        
        $subAttribute = new Attribute();
        $subAttribute->setName('nom');
        $subAttribute->setLabel('Nom');
        $subAttribute->setType(new StringAttributeValueStrategy());
        $attribute->add($subAttribute);
        
        $subAttribute = new Attribute();
        $subAttribute->setName('prenom');
        $subAttribute->setLabel('Prénom');
        $subAttribute->setType(new StringAttributeValueStrategy());
        $attribute->add($subAttribute);
        
        $subAttribute = new Attribute();
        $subAttribute->setName('email');
        $subAttribute->setLabel('EMail');
        $subAttribute->setType(new StringAttributeValueStrategy());
        $attribute->add($subAttribute);
        
        $subAttribute = new Attribute();
        $subAttribute->setName('telephoneFixe');
        $subAttribute->setLabel('Tél. fixe');
        $subAttribute->setType(new StringAttributeValueStrategy());
        $attribute->add($subAttribute);
        
        $subAttribute = new Attribute();
        $subAttribute->setName('telephoneMobile');
        $subAttribute->setLabel('Tél. mobile');
        $subAttribute->setType(new StringAttributeValueStrategy());
        $attribute->add($subAttribute);
        
        $this->associationCollection[] = $attribute;
        
        // Adresses...
        $attribute = new AttributeCollection();
        $attribute->setName('adresses');
        $attribute->setOccurrences(2);
        
        $subAttribute = new Attribute();
        $subAttribute->setName('isSiege');
        $subAttribute->setLabel('Adresse du siège');
        $subAttribute->setType(new BooleanAttributeValueStrategy());
        $attribute->add($subAttribute);
        
        $subAttribute = new Attribute();
        $subAttribute->setName('adresse1');
        $subAttribute->setLabel('Adresse 1');
        $subAttribute->setType(new StringAttributeValueStrategy());
        $attribute->add($subAttribute);
        
        $subAttribute = new Attribute();
        $subAttribute->setName('adresse2');
        $subAttribute->setLabel('Adresse 2');
        $subAttribute->setType(new StringAttributeValueStrategy());
        $attribute->add($subAttribute);
        
        $subAttribute = new Attribute();
        $subAttribute->setName('codePostal');
        $subAttribute->setLabel('Code Postal');
        $subAttribute->setType(new StringAttributeValueStrategy());
        $attribute->add($subAttribute);
        
        $subAttribute = new Attribute();
        $subAttribute->setName('ville');
        $subAttribute->setLabel('Ville');
        $subAttribute->setType(new StringAttributeValueStrategy());
        $attribute->add($subAttribute);
        
        $subAttribute = new Attribute();
        $subAttribute->setName('siteWeb');
        $subAttribute->setLabel('Site Web');
        $subAttribute->setType(new StringAttributeValueStrategy());
        $attribute->add($subAttribute);
        
        $subAttribute = new Attribute();
        $subAttribute->setName('email');
        $subAttribute->setLabel('EMail');
        $subAttribute->setType(new StringAttributeValueStrategy());
        $attribute->add($subAttribute);
        
        $this->associationCollection[] = $attribute;
        
        /**
        // Postes...
        $attribute = new AttributeCollection();
        $attribute->setName('postes');
        
        $subAttribute = new Attribute();
        $subAttribute->setName('description');
        $subAttribute->setLabel('Description du poste');
        $subAttribute->setType(new StringAttributeValueStrategy());
        $attribute->add($subAttribute);
        
        $subAttribute = new Attribute();
        $subAttribute->setName('dateCreation');
        $subAttribute->setLabel('Date de création');
        $subAttribute->setType(new DateAttributeValueStrategy());
        $attribute->add($subAttribute);
        
        $subAttribute = new Attribute();
        $subAttribute->setName('isActive');
        $subAttribute->setLabel('Fiche poste active');
        $subAttribute->setType(new BooleanAttributeValueStrategy());
        $attribute->add($subAttribute);
        
        $subAttribute = new Attribute();
        $subAttribute->setName('contactPublic');
        $subAttribute->setLabel('Contact du public');
        $subAttribute->setType(new BooleanAttributeValueStrategy());
        $attribute->add($subAttribute);
        
        $subAttribute = new Attribute();
        $subAttribute->setName('sexe');
        $subAttribute->setLabel('Sexe');
        $subAttribute->setType(new NumberAttributeValueStrategy());
        $attribute->add($subAttribute);
        
        $subAttribute = new Attribute();
        $subAttribute->setName('competenceProSouhaitee');
        $subAttribute->setLabel('Compétences professionnelles souhaitées');
        $subAttribute->setType(new BooleanAttributeValueStrategy());
        $attribute->add($subAttribute);
        
        $subAttribute = new Attribute();
        $subAttribute->setName('permisConduire');
        $subAttribute->setLabel('Permis requis');
        $subAttribute->setType(new BooleanAttributeValueStrategy());
        $attribute->add($subAttribute);
        
        $subAttribute = new Attribute();
        $subAttribute->setName('typePermis');
        $subAttribute->setLabel('Type de permis');
        $subAttribute->setType(new NumberAttributeValueStrategy());
        $attribute->add($subAttribute);
        
        $subAttribute = new Attribute();
        $subAttribute->setName('vehiculePersonnel');
        $subAttribute->setLabel('Nécessite un véhicule personnel');
        $subAttribute->setType(new BooleanAttributeValueStrategy());
        $attribute->add($subAttribute);
        
        $subAttribute = new Attribute();
        $subAttribute->setName('fraisRembourses');
        $subAttribute->setLabel('Frais remboursés');
        $subAttribute->setType(new BooleanAttributeValueStrategy());
        $attribute->add($subAttribute);
        
        $subAttribute = new Attribute();
        $subAttribute->setName('nbPoste');
        $subAttribute->setLabel('Nb. postes');
        $subAttribute->setType(new NumberAttributeValueStrategy());
        $attribute->add($subAttribute);
        
        $subAttribute = new Attribute();
        $subAttribute->setName('formationAssuree');
        $subAttribute->setLabel('Formation assurée');
        $subAttribute->setType(new BooleanAttributeValueStrategy());
        $attribute->add($subAttribute);
        
        $subAttribute = new Attribute();
        $subAttribute->setName('planning');
        $subAttribute->setLabel('Planning');
        $subAttribute->setType(new StringAttributeValueStrategy());
        $attribute->add($subAttribute);
        
        $subAttribute = new Attribute();
        $subAttribute->setName('accesTransport');
        $subAttribute->setLabel('Moyen de transport');
        $subAttribute->setType(new StringAttributeValueStrategy());
        $attribute->add($subAttribute);
        
        // Mode de bénévolat
        $subAttribute = new AttributeCollection();
        $subAttribute->setName('mode');
        
        $paramAttribute = new Attribute();
        $paramAttribute->setName('code');
        $paramAttribute->setLabel('Code Mode');
        $subAttribute->add($paramAttribute);
        
        $paramAttribute = new Attribute();
        $paramAttribute->setName('libelle');
        $paramAttribute->setLabel('Libellé Mode');
        $subAttribute->add($paramAttribute);
        
        $attribute->add($subAttribute);
        
        // Type de poste
        $subAttribute = new AttributeCollection();
        $subAttribute->setName('type');
        
        $paramAttribute = new Attribute();
        $paramAttribute->setName('code');
        $paramAttribute->setLabel('Code Type');
        $subAttribute->add($paramAttribute);
        
        $paramAttribute = new Attribute();
        $paramAttribute->setName('libelle');
        $paramAttribute->setLabel('Libellé Type');
        $subAttribute->add($paramAttribute);
        
        $attribute->add($subAttribute);
        
        // Tranche d'âge
        $subAttribute = new AttributeCollection();
        $subAttribute->setName('tranches');
        
        $paramAttribute = new Attribute();
        $paramAttribute->setName('code');
        $paramAttribute->setLabel('Code Tranche');
        $subAttribute->add($paramAttribute);
        
        $paramAttribute = new Attribute();
        $paramAttribute->setName('libelle');
        $paramAttribute->setLabel('Libellé Tranche');
        $subAttribute->add($paramAttribute);
        
        $attribute->add($subAttribute);
        
        // Publics
        $subAttribute = new AttributeCollection();
        $subAttribute->setName('publics');
        
        $paramAttribute = new Attribute();
        $paramAttribute->setName('code');
        $paramAttribute->setLabel('Code Public');
        $subAttribute->add($paramAttribute);
        
        $paramAttribute = new Attribute();
        $paramAttribute->setName('libelle');
        $paramAttribute->setLabel('Libellé Public');
        $subAttribute->add($paramAttribute);
        
        $attribute->add($subAttribute);
        
        $this->associationCollection[] = $attribute;
        */
        
    }
}

