import { AccueillantModel } from './../../../../shared/models/accueillant-model';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { map, take } from 'rxjs/operators';
import { environment } from './../../../../../environments/environment';
import { HttpClient, HttpEvent, HttpHeaders, HttpResponse } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AccueillantService {

  constructor(
    private httpClient: HttpClient
  ) { }

  public all(): Observable<AccueillantModel[]> {
    return this.httpClient.get<AccueillantModel[]>(
      `${environment.api}accueillant`
    ).pipe(
      take(1),
      map((accueillants: AccueillantModel[]) => {
        return accueillants.map((accueillant) => new AccueillantModel().deserialize(accueillant));
      })
    );
  }

  public one(id: number): Observable<AccueillantModel> {
    return this.httpClient.get<AccueillantModel>(
      `${environment.api}accueillant/${id}`
    )
    .pipe(
      take(1),
      map((response: any) => new AccueillantModel().deserialize(response))
    );
  }

  public add(data: any): Observable<HttpResponse<any>> {
    return this.httpClient.post<AccueillantModel>(
      `${environment.api}accueillant`,
      data,
      {
        observe: 'response'
      }
    );
  }

  public update(data: AccueillantModel): Observable<HttpResponse<any>> {
    return this.httpClient.put<AccueillantModel>(
      `${environment.api}accueillant`,
      {accueillant: data},
      {
        observe: 'response'
      }
    );
  }

  public remove(id: number): Observable<HttpResponse<any>> {
    return of(null);
  }
}
