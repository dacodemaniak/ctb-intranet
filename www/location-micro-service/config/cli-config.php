<?php
/**
* @name cli-config.php
* @author IDea Factory (jean-luc.a@ideafactory.fr) - Aug. 2020
* @version 1.0.0
* @abstract Command Line Interface to work with Doctrine ORM
*/
require_once(__DIR__ . '/../vendor/autoload.php');


// Defines space name from where pick the ConsoleRunner class
use IDea\Core\ORM\EntityManager;
use Doctrine\ORM\Tools\Console\ConsoleRunner;
use IDea\Core\Config\Environment;

// Load environment vars
new Environment();

// Get the instance of my own EntityManager
$instance = EntityManager::getEntityManager();

// Finally returns the Helper that allow Doctrine CLI commands
return ConsoleRunner::createHelperSet($instance->getManager());