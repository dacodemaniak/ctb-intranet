import { Injectable } from '@angular/core';
import { environment } from './../../../../../environments/environment';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';
import { map, take } from 'rxjs/operators';

import { CategorieProfessionnelleModel } from '../../../../shared/models/categorie-professionnelle-model';

@Injectable({
  providedIn: 'root'
})
export class CategorieProfessionnelleService {


  private categories: CategorieProfessionnelleModel[] = [];

  constructor(private httpClient: HttpClient) {
    this.fetch().subscribe();
  }

  public getAll(): CategorieProfessionnelleModel[] {
    return this.categories;
  }

  public fetch(): Observable<any> {
    return this.httpClient.get<CategorieProfessionnelleModel[]>(
      `${environment.api}categorieprofessionnelle`
    ).pipe(
      take(1),
      map((results) => {
        results.map((result: CategorieProfessionnelleModel) => {
          this.categories.push(new CategorieProfessionnelleModel().deserialize(result));
        });
      })
    );
  }
}
