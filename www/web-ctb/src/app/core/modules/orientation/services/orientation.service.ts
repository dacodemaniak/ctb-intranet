import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
  take,
  map
} from 'rxjs/operators';

import { environment } from './../../../../../environments/environment';
import { OrientationModel } from './../models/orientation-model';

@Injectable({
  providedIn: 'root'
})
export class OrientationService {

  constructor(
    private httpClient: HttpClient
  ) { }

  public all(): Observable<OrientationModel[]> {
    return this.httpClient
      .get(
        `${environment.api}orientation`
      )
      .pipe(
        take(1),
        map((results: any) => {
          return results.map((result: any) => {
            return new OrientationModel().deserialize(result);
          });
        })
      );
  }
}
