<?php
namespace Ctb\Controllers;

/**
 * @name CategorieProfessionnelle
 * @author IDea Factory (jean-luc.a@ideafactory.fr) - Feb-2021
 * @version 1.0.0
 * @category Controller
 * @abstract Handle routes for CategorieProfessionnelle
 */

use IDea\Core\Controller\Controller;

use IDea\Core\Http\Request\Request;
use IDea\Core\Annotations\AltoRoute;


use IDea\Core\Http\Response\Response;
use IDea\Core\Http\Response\JsonResponse;

use Ctb\Services\CategorieProfessionnelleService;

use Ctb\Entities\Benevole;
use Ctb\Controllers\Helpers\ParamController;


class CategorieProfessionnelle extends ParamController {



	/**
	 * Controller constructor
	 *  Inject parameter in $service attribute
	 * @param \Ctb\Services\CategorieProfessionnelleService $service
	 * @param ParamDto $dto
	*/
	public function __construct(CategorieProfessionnelleService $service) {
	    
	    parent::__construct();
	    
	    $this->dto
	       ->setParamClass(\Ctb\Entities\CategorieProfessionnelle::class)
	       ->addEntityClass(Benevole::class);
	}

	/**
	 * @AltoRoute(
	 *  path="/categorieprofessionnelle",
	 *  name="all_categorie_professionnelle"
	 * )
	 * @return Response
	 */
	public function all(): Response {
        return parent::all();
	}
	
	/**
	 * @AltoRoute(
	 *  path="/categorieprofessionnelle/[a:code]",
	 *  name="categorie_bycode"
	 * )
	 * @return Response
	 */
	public function byCode(string $code): Response {
        return parent::byCode($code);
	}
}