import { Injectable } from '@angular/core';

import { environment } from './../../../../../environments/environment';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';
import { map, take } from 'rxjs/operators';

import { SituationSocialeModel } from './../../../../shared/models/situation-sociale-model';

@Injectable({
  providedIn: 'root'
})
export class SituationSocialeService {

  private situations: SituationSocialeModel[] = [];

  constructor(private httpClient: HttpClient) {
    this.fetch().subscribe();
  }

  public getAll(): SituationSocialeModel[] {
    return this.situations;
  }

  public fetch(): Observable<any> {
    return this.httpClient.get<SituationSocialeModel[]>(
      `${environment.api}situation`
    ).pipe(
      take(1),
      map((results) => {
        results.map((result: SituationSocialeModel) => {
          this.situations.push(new SituationSocialeModel().deserialize(result));
        });
      })
    );
  }
}
