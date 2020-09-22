import { KeywordModel } from './../models/keyword-model';
import { Observable, of } from 'rxjs';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class KeywordService {
  private keywords: KeywordModel[] = [];
  constructor() {
    this.hydrate();
  }

  public fetch(keyword: string): Observable<any[]> {
    const filter: KeywordModel[] = this.keywords.filter((object) => object.getMotCle().startsWith(keyword));
    return of(filter);
  }

  private hydrate(): void {
    this.keywords.push(new KeywordModel()
      .deserialize({id: 1, motCle: 'Blih'}));

    this.keywords.push(new KeywordModel()
      .deserialize({id: 2, motCle: 'Blah'}));

    this.keywords.push(new KeywordModel()
      .deserialize({id: 1, motCle: 'Bluh'}));
  }
}
