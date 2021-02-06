import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';
import { take, map } from 'rxjs/operators';

import { TypePosteModel } from './../models/type-poste-model';

import { environment } from './../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TypePosteService {

  constructor(
    private httpClient: HttpClient
  ) { }

  public all(): Observable<TypePosteModel[]> {
    return this.httpClient.get<any>(
      `${environment.api}typeposte`
    ).pipe(
      take(1),
      map((response: any) => {
          return response.map((typePoste) => {
            return new TypePosteModel().deserialize(typePoste);
          });
      })
    );
  }
}
