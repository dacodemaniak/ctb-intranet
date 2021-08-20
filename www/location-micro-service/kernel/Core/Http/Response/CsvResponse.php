<?php
namespace IDea\Core\Http\Response;

/**
 * @name JsonResponse
 * @author IDea Factory (jean-luc.a@ideafactory.fr) - June 2020
 * @version 1.0.0
 * @category Http
 * @namespace Memory\Common\Http\Response
 * @abstract Build JSON headers and send JSON response to the server
 *
 */
use IDea\Core\Http\Response\Response;
use IDea\Core\Http\Response\HttpResponse;

final class CsvResponse extends HttpResponse {

    public function __construct($content, int $httpStatus = 200){
        parent::__construct($content, $httpStatus);
        
        $this->setHeaders();
    }
    
    /**
     * @Override
     * 
     * @param mixed $content
     * 
     * Send the response and headers to webserver
     */
    public function send(): void {
        $this->sendHeaders();
        
        http_response_code($this->httpStatus); // Send the HTTP Status Code (default 200)
        
        echo $this->content;
    }
    
    
    /**
     * @Override
     *  Sets the headers to pass through CORS restriction and to send the correct MIME type
     */
    protected function setHeaders(): void {
        $this->headers['Content-Type'] = 'text/csv; charset=utf-8';
        $this->headers['Content-Disposition'] = 'attachment; filename="download.csv"';
        $this->headers['Expires'] = '0';
        $this->headers['Cache-Control'] = 'must-revalidate';
        $this->headers['Pragma'] = 'public';
        $this->headers['Content-Length'] = strlen($this->content);
    }
}

