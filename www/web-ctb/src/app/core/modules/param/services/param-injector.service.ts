import { CategorySrategy } from './../strategy/category-strategy';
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
    this.strategies.set('categorie', new CategorySrategy());
  }

  public load(paramId: string): Observable<any> {
    // Make an instance of the service
    return of(this.strategies.get(paramId).load(this.httpClient));
  }
}
