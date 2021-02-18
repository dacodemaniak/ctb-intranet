import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';
import { take, map } from 'rxjs/operators';

import { ModeBenevolatModel } from '../models/mode-benevolat-model';

import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ModeBenevolatService {

  constructor(
    private httpClient: HttpClient
  ) { }

  public all(): Observable<ModeBenevolatModel[]> {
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
}
