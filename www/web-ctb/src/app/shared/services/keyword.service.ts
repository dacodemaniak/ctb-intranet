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
  private static httpClient: HttpClient;
  private keywords: KeywordModel[] = [];
  private datas: KeywordModel[] = [];

  constructor(private httpClient: HttpClient) {
    KeywordService.httpClient = this.httpClient;
  }

  public getAll(): KeywordModel[] {
    return this.datas;
  }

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

  public all(): Observable<any> {
    return this.httpClient.get<KeywordModel[]>(
      `${environment.api}keyword`
    ).pipe(
      take(1),
      map((results) => {
        results.map((result: any) => {
          this.datas.push(new KeywordModel().deserialize(result));
        });
      })
    );
  }
}
