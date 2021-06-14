<?php
namespace Ctb\Controllers;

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
use Ctb\Services\KeywordService;
use IDea\Core\Http\Request\Request;
use IDea\Core\Annotations\AltoRoute;

class Keyword extends Controller {
    
    /**
     * Service for Location entity management
     * @var \Ctb\Service\KeywordService
     */
    private $keywordService;
    
    /**
     * Controller constructor
     *  Inject parameter in keywordService attribute
     * @param \Ctb\Services\KeywordService $keywordService
     */
    public function __construct(\Ctb\Services\KeywordService $keywordService) {}
    
    /**
     * @AltoRoute(
     *  path="/keyword/[aa:partial]",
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
    
    /**
     * @AltoRoute(
     *  path="/keyword/associations/[aa:partial]",
     *  name="keyword_associations"
     * )
     *
     * Returns association ids list from partial keyword
     * @return Response
     */
    public function associations(string $partial): Response {
        $results = $this->keywordService->contains($partial);
        
        echo 'Results count : ' . count($results) . ' for ' . $partial . "\n";
        if (count($results)) {
            return new JsonResponse(
                $results
            );
        }
        
        return new JsonResponse(
            ['message' => 'Aucune association ne correspond à ce mot-clé'],
            404
        );

    }
}