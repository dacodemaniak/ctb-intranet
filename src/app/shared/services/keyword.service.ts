import { HttpClient, HttpResponse } from '@angular/common/http';
import { KeywordModel } from './../models/keyword-model';
import { Observable, of } from 'rxjs';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { map, take, tap } from 'rxjs/operators';
import { ParamModelInterface } from '../interfaces/param-model.interface';
import { FormControl } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class KeywordService {
  private static httpClient: HttpClient;
  private keywords: KeywordModel[] = [];
  private datas: KeywordModel[] = [];

  constructor(private httpClient: HttpClient) {
    KeywordService.httpClient = this.httpClient;
    this.all().subscribe();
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

  public allKeywords(): Observable<any[]> {
    return this.httpClient.get<any[]>(
      `${environment.api}keyword`
    );
  }

  public save(data: ParamModelInterface): Observable<HttpResponse<any>> {
    if (data.id === 0) {
      return this.httpClient.post<ParamModelInterface>(
        `${environment.api}keyword`,
        data,
        {
          observe: 'response'
        }
      );
    }
    return this.httpClient.put<ParamModelInterface>(
      `${environment.api}keyword`,
      data,
      {
        observe: 'response'
      }
    );
  }

  public toggleStatus(id: number): Observable<HttpResponse<any>> {
    return this.httpClient.patch<any>(
      `${environment.api}keyword/${id}`,
      {},
      {
        observe: 'response'
      }
    ).pipe(
      tap(() => {
        const param: KeywordModel = this.keywords.find((obj: KeywordModel) => obj.getId() === id);
        param.setIsActive(!param.isIsActive());
        this.keywords.splice(
          this.keywords.findIndex((obj: any) => obj.id === id),
          1,
          param        
        )
      })
    );
  }

  public remove(id: number): Observable<HttpResponse<any>> {
    return this.httpClient.delete(
      `${environment.api}keyword/${id}`,
      {
        observe: 'response'
      }
    ).pipe(
      tap(() => {
        this.keywords.splice(
          this.keywords.findIndex((obj: any) => obj.id === id),
          1
        )
      })
    );
  }

  public alreadyExists(control: FormControl): Promise<any> {
    return new Promise((resolve: any) => {
      KeywordService.httpClient.get<HttpResponse<any>>(
        `${environment.api}keyword/${control.value}`,
        {
          observe: 'response'
        }
      ).pipe(
        take(1)
      ).subscribe((response: HttpResponse<any>) => {
        if (response.status === 200) {
          resolve(null);
        } else {
          resolve({alreadyExists: true});
        }
      }, (error: any) => {
        resolve({alreadyExists: true});
      });
    });
  }
}
