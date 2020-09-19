<?php
namespace IDea\Entities;


/**
 * @name Location
 * @author IDea Factory (jean-luc.a@ideafactory.fr) - June 2020
 * @version 1.0.0
 * @category Entity
 * @abstract Poor entity implementation (with Doctrine support!)
 */



use Doctrine\ORM\Mapping as ORM;
use Doctrine\ORM\Mapping\Index as Index;
use GeoIO\Geometry\Point;
use IDea\Repositories\LocationRepository;
use IDea\Core\Annotations\Api as Api;

/**
 * @ORM\Entity(repositoryClass=LocationRepository::class)
 * @ORM\Table(
 *  name="locations",
 *  indexes={
 *      @Index(name="name_idx", columns={"name"}),
 *      @Index(name="zipcode_idx", columns={"zipCode"})
 *  }
 * )
 */

class Location {
    
    /**
     * ID
     * @var int
     *
     * @ORM\Id
     * @ORM\GeneratedValue
     * @ORM\Column(type="integer")
     */
    private $id;
    
    /**
     * Name of city
     * @var string
     *
     * @ORM\Column(type="string")
     * 
     * @Api(
     *  routes={"partial_name_location","zipcode_location", "partial_location"},
     *  methods={"GET"}
     * )
     */
    private $name;
    
    /**
     * INSEE codification
     * @var string
     *
     * @ORM\Column(type="string")
     */
    private $insee;

    /**
     * Zip code
     * @var string
     *
     * @ORM\Column(type="string")
     * 
     * @Api(
     *  routes={"partial_name_location","zipcode_location", "partial_location"},
     *  methods={"GET"}
     * )
     */
    private $zipCode;
    
    /**
     * GPS coords
     * @var json
     *
     * @ORM\Column(type="json")
     */
    private $coords;

    
    
    public function __construct(){}
    
    /**
     * Get the ID of the city
     * @return int
     */
    public function getId(): ?int {
        return $this->id;
    }
    
    /**
     * Gets the city name
     * @return string
     */
    public function getName(): ?string {
        return $this->name;
    }
    
    /**
     * Sets location name
     * 
     * @param string $name
     * @return self
     */
    public function setName(string $name): self {
        $this->name = $name;
        
        return $this;
    }
    
    
    /**
     * Get the INSEE for the city
     * @return string|NULL
     */
    public function getInsee(): ?string {
        return $this->insee;
    }
    
    /**
     * Sets location INSEE codification
     * 
     * @param string $insee
     * @return self
     */
    public function setInsee(string $insee): self {
        $this->insee = $insee;
        
        return $this;
    }
    
    /**
     * Get zip code
     * @return string|NULL
     */
    public function getZipCode(): ?string {
        return $this->zipCode;
    }
    
    /**
     * Sets location zipCode
     * @param string $zipCode
     * @return self
     */
    public function setZipCode(string $zipCode): self {
        $this->zipCode = $zipCode;
        
        return $this;
    }
    
    /**
     * Get GPS coords (comma separated)
     * @return string|NULL
     */
    public function getCoords(): ?string {
        return $this->coords;
    }
    
    /**
     * Sets GPS coords of the location
     * @param string $coords
     * @return self
     */
    public function setCoords(string $coords): self {
        if (strlen($coords)) {
            $coordsParts = explode(',', $coords);
            
            $jsonCoords = [
                'lat' => $coordsParts[0],
                'lon' => $coordsParts[1]
            ];
            
            
        } else {
            $jsonCoords = [
                'lat' => 0.0,
                'lon' => 0.0
            ];
        }
        
        $this->coords = json_encode($jsonCoords);
        
        return $this;
    }
    
}