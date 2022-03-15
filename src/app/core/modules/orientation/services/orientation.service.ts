import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import {
  take,
  map
} from 'rxjs/operators';

import { environment } from './../../../../../environments/environment';
import { OrientationModel } from './../models/orientation-model';

@Injectable({
  providedIn: 'root'
})
export class OrientationService {
  private _filters: BehaviorSubject<Map<string, any[]>> = new BehaviorSubject<Map<string, any[]>>(new Map());

  constructor(
    private httpClient: HttpClient
  ) { }

  public all(): Observable<OrientationModel[]> {
    return this.httpClient
      .get(
        `${environment.api}orientation`
      )
      .pipe(
        take(1),
        map((results: any) => {
          return results.map((result: any) => {
            return new OrientationModel().deserialize(result);
          });
        })
      );
  }

  public update(attribution: any): Observable<HttpResponse<any>> {
    return this.httpClient.put(
      `${environment.api}orientation/${attribution.id}`,
      attribution,
      {
        observe: 'response'
      }
    );
  }

  public remove(id: number): Observable<HttpResponse<any>> {
    return this.httpClient.delete(
      `${environment.api}orientation/${id}`,
      {
        observe: 'response'
      }
    );
  }

  public get filters(): BehaviorSubject<Map<string, any[]>> {
    return this._filters;
  }

  public addFilter(filterType: string, value: any): void {
    const filters: Map<string, any> = this._filters.getValue();

    filters.set(filterType, [value]);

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
