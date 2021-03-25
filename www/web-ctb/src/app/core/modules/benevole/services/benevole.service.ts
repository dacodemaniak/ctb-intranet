import { BenevoleModel } from './../../../../shared/models/benevole-model';
import { BenevoleDtoInterface } from './../helpers/interfaces/benevole-dto-interface';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { environment } from './../../../../../environments/environment';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class BenevoleService {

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
}
