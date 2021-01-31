import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';
import { take, map } from 'rxjs/operators';

import { TypePublicModel } from '../models/type-public-model';

import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TypePublicService {

  constructor(
    private httpClient: HttpClient
  ) { }

  public all(): Observable<TypePublicModel[]> {
    return this.httpClient.get<any>(
      `${environment.api}typepublic/list`
    ).pipe(
      take(1),
      map((response: any) => {
          return response.map((typePublic) => {
            return new TypePublicModel().deserialize(typePublic);
          });
      })
    );
  }
}
