import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { AdresseModel } from '../models/adresse-model';
import { map, take } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AdresseService {

  constructor(
    private httpClient: HttpClient,
  ) { }

  public byAssociation(id: number): Observable<AdresseModel[]> {
    return this.httpClient.get<any>(
      `${environment.api}adresse/association/${id}`
    ).pipe(
      take(1),
      map((response: any) => {
          const adresses: AdresseModel[] = [];
          response.forEach(adresse => {
            adresses.push(new AdresseModel().deserialize(adresse));
          });
          return adresses;
      })
    );
  }

  public save(adresseData: any): Observable<any> {

    if (adresseData.id && adresseData.id !== '') {
      return this.httpClient.put<AdresseModel>(
        `${environment.api}adresse/association`,
        adresseData
      );
    } else {
      return this.httpClient.post<AdresseModel>(
        `${environment.api}adresse/association`,
        adresseData
      );
    }

  }
}
