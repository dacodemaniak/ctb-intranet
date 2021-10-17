import { Injectable } from '@angular/core';

import { environment } from './../../../../../environments/environment';
import { HttpClient, HttpResponse } from '@angular/common/http';

import { Observable } from 'rxjs';
import { map, take, tap } from 'rxjs/operators';

import { SituationSocialeModel } from './../../../../shared/models/situation-sociale-model';
import { ParamModelInterface } from 'src/app/shared/interfaces/param-model.interface';
import { FormControl } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class SituationSocialeService {

  private situations: SituationSocialeModel[] = [];
  private static httpClient: HttpClient;

  constructor(private httpClient: HttpClient) {
    SituationSocialeService.httpClient = this.httpClient;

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

  public toggleStatus(id: number): Observable<HttpResponse<any>> {
    return this.httpClient.patch<any>(
      `${environment.api}situation/${id}`,
      {},
      {
        observe: 'response'
      }
    ).pipe(
      tap(() => {
        const param: SituationSocialeModel = this.situations.find((obj: SituationSocialeModel) => obj.getId() === id);
        param.setIsActive(!param.isIsActive());
        this.situations.splice(
          this.situations.findIndex((obj: any) => obj.id === id),
          1,
          param        
        )
      })
    );
  }

  public remove(id: number): Observable<HttpResponse<any>> {
    return this.httpClient.delete(
      `${environment.api}situation/${id}`,
      {
        observe: 'response'
      }
    ).pipe(
      tap(() => {
        this.situations.splice(
          this.situations.findIndex((obj: any) => obj.id === id),
          1
        )
      })
    );
  }

  public save(data: ParamModelInterface): Observable<HttpResponse<any>> {
    if (data.id === 0) {
      return this.httpClient.post<ParamModelInterface>(
        `${environment.api}situation`,
        data,
        {
          observe: 'response'
        }
      );
    }
    return this.httpClient.put<ParamModelInterface>(
      `${environment.api}situation`,
      data,
      {
        observe: 'response'
      }
    );
  }

  public alreadyExists(control: FormControl): Promise<any> {
    return new Promise((resolve: any) => {
      SituationSocialeService.httpClient.get<HttpResponse<any>>(
        `${environment.api}situation/${control.value}`,
        {
          observe: 'response'
        }
      ).pipe(
        take(1)
      ).subscribe((response: HttpResponse<any>) => {
        if (response.status === 200) {
          resolve(null);
        } else {
          resolve({alreadyExists: true});
        }
      }, (error: any) => {
        resolve({alreadyExists: true});
      });
    });
  }
}
