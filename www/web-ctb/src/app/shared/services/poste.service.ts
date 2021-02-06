import { AddPosteDto } from './../../core/modules/poste/helpers/add-poste-dto';
import { AddPosteInterface } from './../../core/modules/poste/helpers/interface/add-poste-interface';
import { Injectable } from '@angular/core';
import { environment } from './../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PosteService {

  constructor(
    private httpClient: HttpClient
  ) { }

  public save(dto: AddPosteDto): Observable<any> {
    return this.httpClient.post<AddPosteInterface>(
      `${environment.api}/poste`,
      dto.poste
    );
  }
}
