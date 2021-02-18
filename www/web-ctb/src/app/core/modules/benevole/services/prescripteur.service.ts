import { Injectable } from '@angular/core';

import { environment } from './../../../../../environments/environment';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';
import { map, take } from 'rxjs/operators';

import { PrescripteurModel } from './../../../../shared/models/prescripteur-model';

@Injectable({
  providedIn: 'root'
})
export class PrescripteurService {

  private prescripteurs: PrescripteurModel[] = [];

  constructor(private httpClient: HttpClient) {
    this.fetch().subscribe();
  }

  public getAll(): PrescripteurModel[] {
    return this.prescripteurs;
  }

  public fetch(): Observable<any> {
    return this.httpClient.get<PrescripteurModel[]>(
      `${environment.api}prescripteur`
    ).pipe(
      take(1),
      map((results) => {
        results.map((result: PrescripteurModel) => {
          this.prescripteurs.push(new PrescripteurModel().deserialize(result));
        });
      })
    );
  }
}
