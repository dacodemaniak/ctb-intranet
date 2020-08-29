<?php
namespace IDea\Controllers;

/**
 * @name LocationFixture
 * @author IDea Factory - jean-luc.a@ideafactory.fr - Aug. 2020
 * @namespace IDea\Controllers
 * @version 1.0.0
 *  Load French location and coords from official La Poste csv database
 */

use IDea\Core\Controller\Controller;
use IDea\Core\Http\Response\Response;
use IDea\Core\Http\Response\JsonResponse;
use IDea\Services\LocationService;
use IDea\Entities\Location;
use Keboola\Csv\CsvReader;

final class LocationFixture extends Controller {
    /**
     * Location service to handle database
     * @var IDea\Services\LocationService
     */
    private $locationService;
    
    const _DATAS_ = __DIR__ . '/../../var/datas/laposte_hexasmal.csv';
    
    public function __construct() {
        $this->locationService = new LocationService();
    }
    
    /**
     * @AltoRoute(
     *  path="/location/import",
     *  name="location_import"
     * )
     *
     * Import entries from CSV datafile
     * @return Response
     */
    public function loadData(): Response {
        $csvFile = new CsvReader(
            self::_DATAS_,
            ';',
            CsvReader::DEFAULT_ENCLOSURE,
            CsvReader::DEFAULT_ESCAPED_BY,
            1
        );
        
        $rowCounter = 0;
        
        if ($csvFile) {
            
            foreach($csvFile as $row) {
                if (count($row) === 6) {
                    $location = new Location();
                    
                    $location
                        ->setName($row[1])
                        ->setInsee($row[0])
                        ->setZipCode($row[2])
                        ->setCoords($row[5]);
                    $this->locationService->save($location);
                    $rowCounter++;
                }
            }
            $this->locationService->commit();
        }
        
        return new JsonResponse(
            'Data was loaded into database : ' . $rowCounter . ' lines treated'
        );
    }
    
    /**
     * Override
     *
     * @param string $method
     * @param array $args
     *
     * @see Controller, CallableInterface
     */
    public function invoke(string $method, array $args): Response {
        return call_user_func_array([$this, $method], $args);
    }
}

