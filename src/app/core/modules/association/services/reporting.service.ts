import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { environment } from './../../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ReportingService {

  constructor(
    private httpClient: HttpClient
  ) { }

  public download(endPoint: string): Observable<any> {
    return this.httpClient.get<any>(
      `${environment.api}report/${endPoint}`,
      {
        responseType: 'blob' as 'json'
      }
    );
  }
}
