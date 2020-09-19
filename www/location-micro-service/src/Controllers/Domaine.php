<?php
namespace IDea\Controllers;

/**
 * @name Domaine
 * @author IDea Factory (jean-luc.a@ideafactory.fr) - Sept 2020
 * @version 1.0.0
 * @category Controller
 * @abstract Handle routes for Locations
 */

use IDea\Core\Controller\Controller;
use IDea\Core\Http\Response\Response;
use IDea\Core\Http\Response\JsonResponse;
use IDea\Services\DomaineService;
use IDea\Core\Http\Request\Request;
use IDea\Core\Annotations\AltoRoute;

class Domaine extends Controller {
    
    /**
     * Service for Domaine entity management
     * @var IDea\Service\LocationService
     */
    private $domaineService;
    
    /**
     * Controller constructor
     *  Inject parameter in domaineService attribute
     * @param \IDea\Services\DomaineService $locationService
     */
    public function __construct(\IDea\Services\DomaineService $domaineService) {}
    
    /**
     * @AltoRoute(
     *  path="/domaine",
     *  name="all_domain"
     * )
     *
     * Get all of domaines
     * @return Response
     */
    public function all(): Response {
        $results = $this->domaineService->all();
        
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
    /**
     * @AltoRoute(
     *  path="/domaine/name/[a:partial]",
     *  name="partial_name_domain"
     * )
     *
     * Get domains form the partial content provided
     * @return Response
     */
    public function fromName(string $partial): Response {
        $results = $this->domaineService->fromName($partial);
        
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
    
    /**
     * @AltoRoute(
     *  path="/domaine/code/[a:code]",
     *  name="code_domain"
     * )
     *
     * Get domain from the given code
     * @return Response
     */
    public function fromCode(string $code): Response {
        if (strlen($code) === 3 && is_numeric(substr($code, 1, strlen($code)))) {
            $results = $this->domaineService->fromCode($code);
            
            if ($results) {
                return new JsonResponse(
                    $results
                );
            }
            
            return new JsonResponse(
                ['message' => 'No match found'],
                404
                );
        } else {
            return new JsonResponse(
                ['message' => 'Code provided is not a valid code'],
                400
            );
        }
    }

    /**
     * @AltoRoute(
     *  path="/domaine/[a:partial]",
     *  name="partial_domain"
     * )
     *
     * Get domain from both name or code
     * @return Response
     */
    public function nameOrCode(string $partial): Response {
        if (strlen($partial) === 3 && is_numeric(substr($partial, 1, strlen($partial)))) {
            $results = $this->domaineService->fromCode($partial);
        } else {
            $results = $this->domaineService->fromName($partial);
        }
        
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