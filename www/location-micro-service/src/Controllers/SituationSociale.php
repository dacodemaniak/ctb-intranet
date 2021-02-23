<?php
namespace Ctb\Controllers;

/**
 * @name SituationSociale
 * @author IDea Factory (jean-luc.a@ideafactory.fr) - Jan. 2021
 * @version 1.0.0
 * @category Controller
 * @abstract Handle routes for TrancheAge management
 */


use IDea\Core\Http\Response\Response;
use IDea\Core\Http\Response\JsonResponse;
use IDea\Core\Http\Request\Request;
use IDea\Core\Annotations\AltoRoute;

use Ctb\Controllers\Helpers\ParamController;
use Ctb\Services\SituationSocialeService;

use Ctb\Entities\Benevole;

class SituationSociale extends ParamController {
    /**
     * Controller constructor
     *  Inject parameter in sService attribute
     * @param \Ctb\Services\SituationSocialeService $service
     */
    public function __construct(SituationSocialeService $service) {
        parent:__construct();
        
        $this->dto
        ->setParamClass(\Ctb\Entities\CategorieProfessionnelle::class)
        ->addEntityClass(Benevole::class);
    }
    
    /**
     * @AltoRoute(
     *  path="/situation",
     *  name="all_situation"
     * )
     * @return Response
     */
    public function all(): Response {
        return parent::all();
    }
    
    /**
     * @AltoRoute(
     *  path="/situation/[a:code]",
     *  name="situation_bycode"
     * )
     * @return Response
     */
    public function byCode(string $code): Response {
        return parent::byCode($code);
    }
}