import { PrescripteurModel } from './../models/prescripteur-model';
import { NiveauEtudeModel } from './../models/niveau-etude-model';
import { SituationSocialeModel } from './../models/situation-sociale-model';
import { CategorieProfessionnelleModel } from './../models/categorie-professionnelle-model';
import { ModeBenevolatModel } from '../models/mode-benevolat-model';

import { HttpClient } from '@angular/common/http';
import { TypePosteModel } from './../models/type-poste-model';
import { Injectable } from '@angular/core';
import { forkJoin, Observable } from 'rxjs';
import { take, map } from 'rxjs/operators';

import { environment } from './../../../environments/environment';


@Injectable({
  providedIn: 'root'
})
export class BenevoleParamsService {

  constructor(
    private httpClient: HttpClient
  ) { }

  public getParams(): Observable<any> {
    return forkJoin([
      this.typesPoste(),
      this.modesBenevolat(),
      this.situationsSociales(),
      this.niveauxEtude(),
      this.categories(),
      this.prescripteurs()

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

  private situationsSociales(): Observable<SituationSocialeModel[]> {
    return this.httpClient.get<SituationSocialeModel[]>(
      `${environment.api}situation`
    ).pipe(
      take(1),
      map((results) => {
        return results.map((result: SituationSocialeModel) => {
          return new SituationSocialeModel().deserialize(result);
        });
      })
    );
  }

  private niveauxEtude(): Observable<NiveauEtudeModel[]> {
    return this.httpClient.get<NiveauEtudeModel[]>(
      `${environment.api}niveau`
    ).pipe(
      take(1),
      map((results) => {
        return results.map((result: NiveauEtudeModel) => {
          return new NiveauEtudeModel().deserialize(result);
        });
      })
    );
  }

  private categories(): Observable<CategorieProfessionnelleModel[]> {
    return this.httpClient.get<CategorieProfessionnelleModel[]>(
      `${environment.api}categorieprofessionnelle`
    ).pipe(
      take(1),
      map((results) => {
        return results.map((result: CategorieProfessionnelleModel) => {
          return new CategorieProfessionnelleModel().deserialize(result);
        });
      })
    );
  }

  private prescripteurs(): Observable<PrescripteurModel[]> {
    return this.httpClient.get<PrescripteurModel[]>(
      `${environment.api}prescripteur`
    ).pipe(
      take(1),
      map((results) => {
        return results.map((result: PrescripteurModel) => {
          return new PrescripteurModel().deserialize(result);
        });
      })
    );
  }
}

