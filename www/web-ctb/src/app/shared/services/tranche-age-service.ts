import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';
import { take, map } from 'rxjs/operators';

import { TrancheAgeModel } from '../models/tranche-age-model';

import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TrancheAgeService {

  constructor(
    private httpClient: HttpClient
  ) { }

  public all(): Observable<TrancheAgeModel[]> {
    return this.httpClient.get<any>(
      `${environment.api}trancheage/list`
    ).pipe(
      take(1),
      map((response: any) => {
          return response.map((trancheAge) => {
            return new TrancheAgeModel().deserialize(trancheAge);
          });
      })
    );
  }
}
