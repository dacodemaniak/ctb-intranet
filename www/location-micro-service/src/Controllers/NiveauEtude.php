<?php
namespace Ctb\Controllers;

/**
 * @name NiveauEtude
 * @author IDea Factory (jean-luc.a@ideafactory.fr) - Jan. 2021
 * @version 1.0.0
 * @category Controller
 * @abstract Handle routes for NiveauEtude management
 */


use IDea\Core\Http\Response\Response;
use IDea\Core\Http\Response\JsonResponse;
use IDea\Core\Http\Request\Request;
use IDea\Core\Annotations\AltoRoute;

use Ctb\Controllers\Helpers\ParamController;

use Ctb\Services\NiveauEtudeService;
use Ctb\Entities\Benevole;

class NiveauEtude extends ParamController {
    
    /**
     * Controller constructor
     *  Inject parameter in $service attribute
     * @param \Ctb\Services\NiveauEtudeService $service
     */
    public function __construct(NiveauEtudeService $service) {
        parent::__construct();
        
        $this->dto
        ->setParamClass(\Ctb\Entities\NiveauEtude::class)
        ->addEntityClass(Benevole::class);
    }
    
    /**
     * @AltoRoute(
     *  path="/niveau",
     *  name="all_niveau"
     * )
     * @return Response
     */
    public function all(): Response {
        
        return parent::all();
    }
    
    /**
     * @AltoRoute(
     *  path="/niveau/[a:code]",
     *  name="niveau_bycode"
     * )
     * @return Response
     */
    public function byCode(string $code): Response {
        return parent::byCode($code);
    }
}