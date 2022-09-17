import { BenevoleModel } from './../../../../shared/models/benevole-model';
import { BenevoleDtoInterface } from './../helpers/interfaces/benevole-dto-interface';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { environment } from './../../../../../environments/environment';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { map, take } from 'rxjs/operators';
import { ModeWrapper } from '../types/mode-wrapper.type';

@Injectable({
  providedIn: 'root'
})
export class BenevoleService {

  private _filters: BehaviorSubject<Map<string, any[]>> = new BehaviorSubject(new Map());

  constructor(
    private httpClient: HttpClient
  ) { }

  public add(dto: BenevoleDtoInterface): Observable<any> {
    return this.httpClient.post<BenevoleDtoInterface>(
      `${environment.api}benevole`,
      dto
    );
  }

  public update(dto: BenevoleDtoInterface): Observable<any> {
    return this.httpClient.put<BenevoleDtoInterface>(
      `${environment.api}benevole`,
      dto
    );
  }

  public remove(id: number): Observable<HttpResponse<any>> {
    return this.httpClient.delete(
      `${environment.api}benevole/${id}`,
      {
        observe: 'response'
      }
    );
  }

  public addOrientation(benevoleId: number, posteId: number): Observable<HttpResponse<any>> {
    return this.httpClient.post(
      `${environment.api}benevole/orientation`,
      {
        benevole: benevoleId,
        poste: posteId
      },
      {
        observe: 'response'
      }
    );
  }

  public all(): Observable<BenevoleModel[]> {
    return this.httpClient.get<any[]>(
      `${environment.api}benevole`
    ).pipe(
      take(1),
      map((benevoles: any[]) => {
        return benevoles.map((benevoleData: any) => new BenevoleModel().deserialize(benevoleData));
      })
    );
  }

  public one(id: number): Observable<BenevoleModel> {
    return this.httpClient.get<any>(
      `${environment.api}benevole/${id}`
    ).pipe(
      take(1),
      map((benevole: any) => {
        return new BenevoleModel().deserialize(benevole);
      })
    );
  }

  public get filters(): BehaviorSubject<Map<string, any[]>> {
    return this._filters;
  }

  public find(term: string): Observable<number[]> {
    const searchTerm = encodeURIComponent(term);

    return this.httpClient.get<number[]>(
      `${environment.api}benevole/${searchTerm}`,
      {
        observe: 'response'
      }
    ).pipe(
      take(1),
      map((response) => {
        if (response.status === 200) {
          return response.body.map((data: any) => data.id);
        }
        return [];
      })
    );
  }

  public findByName(name: string): Observable<BenevoleModel[]> {
    if (name !== '') {
      const searchTerm = encodeURIComponent(name);

      return this.httpClient.get<number[]>(
        `${environment.api}benevole/nom/${searchTerm}`,
      ).pipe(
        take(1),
        map((response: any[]) => {
          return response.map((data: any) => new BenevoleModel().deserialize(data));
        })
      );  
    }
    
    return of([]);
  }

  public affectedPostes(): Observable<any> {
    return this.httpClient.get<any[]>(
      `${environment.api}affected/benevole/typeposte`
    );
  }

  public firstYear(): Observable<any> {
    return this.httpClient.get<any>(
      `${environment.api}benevole/year/first`
    );
  }

  public download(year: number): Observable<any> {
    return this.httpClient.get<any>(
      `${environment.api}report/stats/${year}`,
      {
        responseType: 'blob' as 'json'
      }
    );
  }

  public actionReport(modes: ModeWrapper[]): Observable<any> {
    return this.httpClient.post<any>(
      `${environment.api}report/stats/action`,
      {
        body: modes,
        responseType: 'blob' as 'json'
      }
    );
  }

  public addFilter(filterType: string, filterDatas: any[]): void {
    const filters: Map<string, any> = this._filters.getValue();

    filters.set(filterType, filterDatas);

    this._filters.next(filters);
  }

  public removeFilter(filterType: string): void {
    const filters: Map<string, any> = this._filters.getValue();

    if (filters.has(filterType)) {
      filters.delete(filterType);
      this._filters.next(filters);
    }
  }

  public resetFilters(): void {
    this._filters.next(new Map());
  }
}
