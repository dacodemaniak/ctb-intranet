<?php
namespace IDea\Controllers;

/**
 * @name Keyword
 * @author IDea Factory (jean-luc.a@ideafactory.fr) - June 2020
 * @version 1.0.0
 * @category Controller
 * @abstract Handle routes for Keyword management
 */

use IDea\Core\Controller\Controller;
use IDea\Core\Http\Response\Response;
use IDea\Core\Http\Response\JsonResponse;
use IDea\Services\KeywordService;
use IDea\Core\Http\Request\Request;
use IDea\Core\Annotations\AltoRoute;

class Keyword extends Controller {
    
    /**
     * Service for Location entity management
     * @var IDea\Service\KeywordService
     */
    private $keywordService;
    
    /**
     * Controller constructor
     *  Inject parameter in keywordService attribute
     * @param \IDea\Services\KeywordService $keywordService
     */
    public function __construct(\IDea\Services\KeywordService $keywordService) {}
    
    /**
     * @AltoRoute(
     *  path="/keyword/[a:partial]",
     *  name="partial_keyword"
     * )
     *
     * Get 20 last keyword containing with partial content
     * @return Response
     */
    public function contains(string $partial): Response {
        
        $results = $this->keywordService->contains($partial);
        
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