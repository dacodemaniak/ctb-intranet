<?php
/**
 * @name index.php
 * @author IDea Factory (jean-luc.a@ideafactory.fr) - June 2020
 * @version 1.0.0
 * @abstract Entry point of the Memory backend
 */

// Load composer class autoloader to avoid to have to require files manually
require_once("./../vendor/autoload.php");

// Imports classes
use IDea\Kernel;

// Instanciate a "Kernel" class to load everything we need to process API
$kernel = Kernel::create();

// Process the current request
$response = $kernel->handleRequest();

// Finally send response to webserver
$response->send();