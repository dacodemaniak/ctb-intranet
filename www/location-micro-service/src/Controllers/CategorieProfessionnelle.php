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
use IDea\Core\Http\Response\Response;
use IDea\Core\Http\Response\JsonResponse;
use IDea\Core\Http\Request\Request;
use IDea\Core\Annotations\AltoRoute;

use Ctb\Services\CategorieProfessionnelleService;

class CategorieProfessionnelle extends Controller {
	/**
	 * Service
	 * @var \Ctb\Services\CategorieProfessionnelleService
	 */
	private $service;

	/**
	 * Controller constructor
	 *  Inject parameter in $service attribute
	 * @param \Ctb\Services\CategorieProfessionnelleService $service
	*/
	public function __construct(CategorieProfessionnelleService $service) {}

	/**
	 * @AltoRoute(
	 *  path="/categorieprofessionnelle",
	 *  name="all_categorie_professionnelle"
	 * )
	 * @return Response
	 */
	public function all(): Response {
		$results = $this->service->all();
		if ($results) {
			return new JsonResponse(
				$results
			);
		}

		return new JsonResponse(
			['message' => 'No match found'],
			404
		);
	}
}