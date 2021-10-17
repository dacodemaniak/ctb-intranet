import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';

import { Observable } from 'rxjs';
import { take, map, tap } from 'rxjs/operators';

import { TrancheAgeModel } from '../models/tranche-age-model';
import { ParamModelInterface } from '../interfaces/param-model.interface';

import { environment } from '../../../environments/environment';
import { FormControl } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class TrancheAgeService {
  private static httpClient: HttpClient;

  private datas: TrancheAgeModel[] = [];

  constructor(
    private httpClient: HttpClient
  ) {
    TrancheAgeService.httpClient = this.httpClient;
    this.fetch().subscribe();
  }

  public getAll(): TrancheAgeModel[] {
    return this.datas;
  }

  public fetch(): Observable<any> {
    return this.httpClient.get<TrancheAgeModel[]>(
      `${environment.api}trancheage`
    ).pipe(
      take(1),
      map((results) => {
        results.map((result: TrancheAgeModel) => {
          this.datas.push(new TrancheAgeModel().deserialize(result));
        });
      })
    );
  }

  public all(): Observable<TrancheAgeModel[]> {
    return this.httpClient.get<any>(
      `${environment.api}trancheage`
    ).pipe(
      take(1),
      map((response: any) => {
          return response.map((trancheAge) => {
            return new TrancheAgeModel().deserialize(trancheAge);
          });
      })
    );
  }
  public save(data: ParamModelInterface): Observable<HttpResponse<any>> {
    if (data.id === 0) {
      return this.httpClient.post<ParamModelInterface>(
        `${environment.api}trancheage`,
        data,
        {
          observe: 'response'
        }
      );
    }
    return this.httpClient.put<ParamModelInterface>(
      `${environment.api}trancheage`,
      data,
      {
        observe: 'response'
      }
    );
  }

  public toggleStatus(id: number): Observable<HttpResponse<any>> {
    return this.httpClient.patch<any>(
      `${environment.api}trancheage/${id}`,
      {},
      {
        observe: 'response'
      }
    ).pipe(
      tap(() => {
        const param: TrancheAgeModel = this.datas.find((obj: TrancheAgeModel) => obj.getId() === id);
        param.setIsActive(!param.isIsActive());
        this.datas.splice(
          this.datas.findIndex((obj: any) => obj.id === id),
          1,
          param        
        )
      })
    );
  }

  public remove(id: number): Observable<HttpResponse<any>> {
    return this.httpClient.delete(
      `${environment.api}trancheage/${id}`,
      {
        observe: 'response'
      }
    ).pipe(
      tap(() => {
        this.datas.splice(
          this.datas.findIndex((obj: any) => obj.id === id),
          1
        )
      })
    );
  }

  public alreadyExists(control: FormControl): Promise<any> {
    return new Promise((resolve: any) => {
      TrancheAgeService.httpClient.get<HttpResponse<any>>(
        `${environment.api}trancheage/${control.value}`,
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
