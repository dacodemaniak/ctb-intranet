import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HomeContentModel } from '../model/home-content-model';

import { environment } from '../../../../../environments/environment';
import { plainToInstance } from 'class-transformer';
import { map, take } from 'rxjs/operators';
import { HomeContentTransformer } from '../model/home-content-transformer';
import { FormGroup } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class HomeEventService {

  constructor(
    private _httpClient: HttpClient
  ) { }

  public findOne(): Observable<Partial<HomeContentModel>> {
    return this._httpClient.get<any>(
      `${environment.api}cms/v1/main`
    )
    .pipe(
      take(1),
      map((model: any) => {
        return new HomeContentTransformer(model).toHomeDisplay()
      })
    )
  }

  public save(formContent: FormGroup): Observable<Partial<HomeContentModel>> {
    const formData: FormData = new FormData()

    formData.append('title', formContent.get('title')?.value)
    formData.append('content', formContent.get('content')?.value)
    formData.append('figure', formContent.get('figure')?.value)

    return this._httpClient.post<any>(
      `${environment.api}cms/v1/main`,
      formData
    )
    .pipe(
      take(1),
      map((model: any) => {
        return plainToInstance(HomeContentModel, model)
      })
    )
  }
}
