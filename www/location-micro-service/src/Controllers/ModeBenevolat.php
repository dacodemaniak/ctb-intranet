<?php
namespace Ctb\Controllers;

/**
 * @name TypePoste
 * @author IDea Factory (jean-luc.a@ideafactory.fr) - Jan. 2021
 * @version 1.0.0
 * @category Controller
 * @abstract Handle routes for TypePoste management
 */

use IDea\Core\Controller\Controller;
use IDea\Core\Http\Response\Response;
use IDea\Core\Http\Response\JsonResponse;
use Ctb\Services\ModeBenevolatService;
use IDea\Core\Http\Request\Request;
use IDea\Core\Annotations\AltoRoute;

use Ctb\Controllers\Helpers\ParamController;
use Ctb\Entities\Benevole;
use Ctb\Entities\Association;

class ModeBenevolat extends ParamController {
    
    /**
     * Controller constructor
     *  Inject parameter in sService attribute
     * @param \Ctb\Services\TypePosteService $service
     */
    public function __construct(ModeBenevolatService $service) {
        parent::__construct();
        
        $this->dto
            ->setParamClass(\Ctb\Entities\ModeBenevolat::class)
            ->addEntityClass(Benevole::class)
            ->addEntityClass(Association::class);
    }
    
    /**
     * @AltoRoute(
     *  path="/modebenevolat",
     *  name="all_mode_benevolat"
     * )
     * @return Response
     */
    public function all(): Response {
        return parent::all();
    }
    
    /**
     * @AltoRoute(
     *  path="/modebenevolat/[a:code]",
     *  name="mode_bycode"
     * )
     * @return Response
     */
    public function byCode(string $code): Response {
        return parent::byCode($code);
    }
}