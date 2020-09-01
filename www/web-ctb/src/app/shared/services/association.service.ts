import { AssociationModel } from './../models/association-model';
import { environment } from './../../../environments/environment';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { take, map } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AssociationService {

  constructor(private httpClient: HttpClient) { }

  public all(): Observable<AssociationModel[]> {
    return this.httpClient.get<any>(
      `${environment.api}associations`
    ).pipe(
      take(1),
      map((response: any) => {
        if (response['hydra:totalItems'] > 0) {
          return response.map((association) => {
            return new AssociationModel().deserialize(association);
          });
        } else {
          return [];
        }
      })
    );
  }

  public fetchCities(zipOrName: string): Observable<any[]> {
    return this.httpClient.get<any[]>(
      `${environment.cities}${zipOrName}`
    );
  }
}
