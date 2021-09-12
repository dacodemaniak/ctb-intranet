import { TrancheAgeStragegy } from './../strategy/tranche-age-strategy';
import { TypePublicStragegy } from './../strategy/type-public-strategy';
import { TypePosteStragegy } from './../strategy/type-poste-strategy';
import { SituationSocialeStragegy } from './../strategy/situation-sociale-strategy';
import { PrescripteurStragegy } from './../strategy/prescripteurt-strategy';
import { NiveauEtudeStrategy } from './../strategy/niveau-etude-strategy';
import { ModeStrategy } from './../strategy/mode-strategy';
import { DomaineStrategy } from './../strategy/domaine-strategy';
import { CategorySrategy } from './../strategy/category-strategy';
import { KeywordStrategy } from './../strategy/keyword-strategy';

import { Strategy } from './../strategy/strategy.interface';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ParamInjectorService {

  private strategies: Map<string, Strategy> = new Map();

  constructor(private httpClient: HttpClient) {
    this.strategies
      .set('categorie', new CategorySrategy())
      .set('domaine', new DomaineStrategy())
      .set('mode', new ModeStrategy())
      .set('niveau', new NiveauEtudeStrategy())
      .set('prescripteur', new PrescripteurStragegy())
      .set('situation', new SituationSocialeStragegy())
      .set('typePoste', new TypePosteStragegy())
      .set('typePublic', new TypePublicStragegy())
      .set('trancheAge', new TrancheAgeStragegy())
      .set('keyword', new KeywordStrategy());
  }

  public load(paramId: string): Observable<any> {
    // Make an instance of the service
    return of(this.strategies.get(paramId).load(this.httpClient));
  }
}
