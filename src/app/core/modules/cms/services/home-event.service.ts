import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HomeContentModel } from '../model/home-content-model';

import { environment } from '../../../../../environments/environment';
import { plainToInstance } from 'class-transformer';
import { map, take } from 'rxjs/operators';
import { HomeContentTransformer } from '../model/home-content-transformer';

@Injectable({
  providedIn: 'root'
})
export class HomeEventService {

  constructor(
    private _httpClient: HttpClient
  ) { }

  public findOne(): Observable<Partial<HomeContentModel>> {
    return this._httpClient.get<any>(
      `${environment.cmsApi}/api/v1/home/main`
    )
    .pipe(
      take(1),
      map((model: any) => {
        return new HomeContentTransformer(model).toHomeDisplay()
      })
    )
  }
}
