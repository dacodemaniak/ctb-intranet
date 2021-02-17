<?php
namespace Ctb\Controllers;

/**
 * @name Prescripteur
 * @author IDea Factory (jean-luc.a@ideafactory.fr) - Feb-2021
 * @version 1.0.0
 * @category Controller
 * @abstract Handle routes for Prescripteur
 */

use IDea\Core\Controller\Controller;
use IDea\Core\Http\Response\Response;
use IDea\Core\Http\Response\JsonResponse;
use IDea\Core\Http\Request\Request;
use IDea\Core\Annotations\AltoRoute;

use Ctb\Services\PrescripteurService;

class Prescripteur extends Controller {
	/**
	 * Service
	 * @var \Ctb\Services\PrescripteurService
	 */
	private $service;

	/**
	 * Controller constructor
	 *  Inject parameter in $service attribute
	 * @param \Ctb\Services\PrescripteurService $service
	*/
	public function __construct(PrescripteurService $service) {}

	/**
	 * @AltoRoute(
	 *  path="/"prescripteur",
	 *  name="all_prescripteur"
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