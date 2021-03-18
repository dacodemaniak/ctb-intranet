import { BenevoleDtoInterface } from './../helpers/interfaces/benevole-dto-interface';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { environment } from './../../../../../environments/environment';
import { Observable } from 'rxjs';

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
}
