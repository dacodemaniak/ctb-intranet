import { Injectable } from '@angular/core';

import { environment } from './../../../../../environments/environment';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';
import { map, take } from 'rxjs/operators';

import { NiveauEtudeModel } from './../../../../shared/models/niveau-etude-model';


@Injectable({
  providedIn: 'root'
})
export class NiveauEtudeService {
  private niveaux: NiveauEtudeModel[] = [];

  constructor(private httpClient: HttpClient) {
    this.fetch();
  }

  public getAll(): NiveauEtudeModel[] {
    return this.niveaux;
  }

  public fetch(): Observable<any> {
    return this.httpClient.get<NiveauEtudeModel[]>(
      `${environment.api}categorieprofessionnelle`
    ).pipe(
      take(1),
      map((results) => {
        results.map((result: NiveauEtudeModel) => {
          this.niveaux.push(new NiveauEtudeModel().deserialize(result));
        });
      })
    );
  }
}
