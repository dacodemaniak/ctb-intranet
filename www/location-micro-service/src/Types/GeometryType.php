<?php
namespace IDea\Types;

/**
 * @name GeometryType
 * @author IDea Factory - jean-luc.a@ideafactory.fr - Aug. 2020
 * @version 1.0.0
 * @namespace IDea\Types
 *  Setup a geometry type for geospatial queries from GIS
 */

use Doctrine\DBAL\Platforms\AbstractPlatform;
use GeoIO\Geometry\Extractor;
use GeoIO\Geometry\Factory;
use GeoIO\WKT\Generator\Generator;
use GeoIO\WKT\Parser\Parser;
use Jsor\Doctrine\PostGIS\Types\GeometryType as BaseGeometryType;

class GeometryType extends BaseGeometryType {
    private static $parser;
    private static $generator;
    
    public function convertToDatabaseValue($value, AbstractPlatform $platform) {
        return self::getGenerator()->generate($value);
    }
    
    public function convertToPHPValue($value, AbstractPlatform $platform) {
        return self::getParser()->parse($value);
    }
    
    public static function getParser() {
        if (!self::$parser) {
            self::$parser = new Parser(new Factory());
        }
        return self::$parser;
    }
    
    public static function getGenerator() {
        if (!self::$generator) {
            self::$generator = new \Generator(
                new Extractor(),
                [
                    'format' => Generator::FORMAT_EWKT,
                    'emit_strid' => true
                ]
            );
        }
        
        return self::$generator;
    }
}

