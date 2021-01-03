import { HttpClient } from '@angular/common/http';
import { KeywordModel } from './../models/keyword-model';
import { Observable, of } from 'rxjs';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { map, take } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class KeywordService {
  private keywords: KeywordModel[] = [];
  constructor(private httpClient: HttpClient) {}

  public fetch(searchTerm: string): Observable<any[]> {
    searchTerm = encodeURIComponent(searchTerm);
    return this.httpClient.get<any>(
      `${environment.api}keyword/${searchTerm}`
    ).pipe(
      take(1),
      map((response: any) => {
          return response.map((keyword: any) => {
            return new KeywordModel().deserialize(keyword);
          });
      })
    );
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
