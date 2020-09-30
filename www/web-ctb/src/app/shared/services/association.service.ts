import { AssociationModel } from './../models/association-model';
import { environment } from './../../../environments/environment';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { take, map } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { AssociationDto } from 'src/app/core/modules/association/helpers/association-dto';

@Injectable({
  providedIn: 'root'
})
export class AssociationService {

  constructor(private httpClient: HttpClient) { }

  public all(): Observable<AssociationModel[]> {
    return this.httpClient.get<any>(
      `${environment.api}association/list`
    ).pipe(
      take(1),
      map((response: any) => {
          return response.map((association) => {
            return new AssociationModel().deserialize(association);
          });
      })
    );
  }

  public byId(id: number): Observable<AssociationModel> {
    return this.httpClient.get<any>(
      `${environment.api}association/${id}`
    ).pipe(
      take(1),
      map((response: any) => {
          return response.map((association) => {
            return new AssociationModel().deserialize(association);
          });
      })
    );
  }

  public save(dto: AssociationDto): Observable<any> {
    return this.httpClient.post<AssociationDto>(
      `${environment.api}association`,
      dto
    );
  }

  public fetchCities(zipOrName: string): Observable<any[]> {
    return this.httpClient.get<any[]>(
      `${environment.api}location/${zipOrName}`
    );
  }
}
