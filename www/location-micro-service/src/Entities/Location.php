<?php
namespace IDea\Entities;

/**
 * @name Gamer
 * @author IDea Factory (jean-luc.a@ideafactory.fr) - June 2020
 * @version 1.0.0
 * @category Entity
 * @abstract Poor entity implementation (with Doctrine support!)
 *
 * @ORM\Entity(repositoryClass=GamerRepository::class)
 * @ORM\Table(name="gamer")
 */

use Doctrine\ORM\Mapping as ORM;
use IDea\Repositories\LocationRepository;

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
     */
    private $zipCode;
    
    /**
     * GPS coords
     * @var string
     *
     * @ORM\Column(type="string")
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
     * Get the INSEE for the city
     * @return string|NULL
     */
    public function getInsee(): ?string {
        return $this->insee;
    }
    
    /**
     * Get zip code
     * @return string|NULL
     */
    public function getZipCode(): ?string {
        return $this->zipCode;
    }
    
    /**
     * Get GPS coords (comma separated)
     * @return string|NULL
     */
    public function getCoords(): ?string {
        return $this->coords;
    }
    
}