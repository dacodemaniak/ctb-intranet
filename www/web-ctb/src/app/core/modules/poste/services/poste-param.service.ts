import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { forkJoin, Observable } from 'rxjs';
import { take, map } from 'rxjs/operators';

import { environment } from './../../../../../environments/environment';

import { TypePosteModel } from './../../../../shared/models/type-poste-model';
import { TrancheAgeModel } from './../../../../shared/models/tranche-age-model';
import { TypePublicModel } from './../../../../shared/models/type-public-model';
import { ModeBenevolatModel } from './../../../../shared/models/mode-benevolat-model';

@Injectable({
  providedIn: 'root'
})
export class PosteParamService {

  constructor(
    private httpClient: HttpClient
  ) { }

  public getParams(): Observable<any> {
    return forkJoin([
      this.typesPoste(),
      this.tranchesAge(),
      this.typesPublic(),
      this.modesBenevolat()
    ]);
  }

  private typesPoste(): Observable<TypePosteModel[]> {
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

  public tranchesAge(): Observable<TrancheAgeModel[]> {
    return this.httpClient.get<any>(
      `${environment.api}trancheage`
    ).pipe(
      take(1),
      map((response: any) => {
          return response.map((trancheAge) => {
            return new TrancheAgeModel().deserialize(trancheAge);
          });
      })
    );
  }

  public typesPublic(): Observable<TypePublicModel[]> {
    return this.httpClient.get<any>(
      `${environment.api}typepublic`
    ).pipe(
      take(1),
      map((response: any) => {
          return response.map((typePublic) => {
            return new TypePublicModel().deserialize(typePublic);
          });
      })
    );
  }

  private modesBenevolat(): Observable<ModeBenevolatModel[]> {
    return this.httpClient.get<any>(
      `${environment.api}modebenevolat`
    ).pipe(
      take(1),
      map((response: any) => {
          return response.map((mode) => {
            return new ModeBenevolatModel().deserialize(mode);
          });
      })
    );
  }
}

