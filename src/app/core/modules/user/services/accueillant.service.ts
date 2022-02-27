import { AccueillantModel } from './../../../../shared/models/accueillant-model';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { filter, flatMap, map, take } from 'rxjs/operators';
import { environment } from './../../../../../environments/environment';
import { HttpClient, HttpEvent, HttpHeaders, HttpResponse } from '@angular/common/http';
import { FormControl } from '@angular/forms';
import { AccueillantInterface } from '../helpers/interfaces/accueillant-interface';

@Injectable({
  providedIn: 'root'
})
export class AccueillantService {
  private static http: HttpClient;
  constructor(
    private httpClient: HttpClient
  ) {
    AccueillantService.http = this.httpClient;
  }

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


  public shortList(): Observable<AccueillantModel[]> {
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

  public remove(id: number): Observable<AccueillantInterface> {
    return this.httpClient.delete<AccueillantInterface>(
      `${environment.api}accueillant/${id}`,
    );
  }

  public alreadyExists(control: FormControl): Promise<any> {
    return new Promise((resolve: any) => {
      AccueillantService.http.get<HttpResponse<any>>(
        `${environment.api}accueillant/check/${control.value}`,
        {
          observe: 'response'
        }
      ).pipe(
        take(1)
      ).subscribe((response: HttpResponse<any>) => {
        if (response.status === 200) {
          resolve(null);
        } else {
          resolve({alreadyExists: true});
        }
      }, (error: any) => {
        resolve({alreadyExists: true});
      });
    });
  }
}
