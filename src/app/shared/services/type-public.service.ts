import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';

import { Observable } from 'rxjs';
import { take, map, tap } from 'rxjs/operators';

import { TypePublicModel } from '../models/type-public-model';

import { environment } from '../../../environments/environment';
import { ParamModelInterface } from '../interfaces/param-model.interface';
import { FormControl } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class TypePublicService {
  private datas: TypePublicModel[] = [];

  private static httpClient: HttpClient;

  constructor(
    private httpClient: HttpClient
  ) {
    TypePublicService.httpClient = this.httpClient;
    this.fetch().subscribe();
  }

  public getAll(): TypePublicModel[] {
    return this.datas;
  }

  public fetch(): Observable<any> {
    return this.httpClient.get<TypePublicModel[]>(
      `${environment.api}typepublic`
    ).pipe(
      take(1),
      map((results) => {
        results.map((result: TypePublicModel) => {
          this.datas.push(new TypePublicModel().deserialize(result));
        });
      })
    );
  }

  public all(): Observable<TypePublicModel[]> {
    return this.httpClient.get<any>(
      `${environment.api}typepublic`
    ).pipe(
      take(1),
      map((response: any) => {
          return response.map((typePublic) => {
            return new TypePublicModel().deserialize(typePublic);
          });
      })
    );
  }

  public save(data: ParamModelInterface): Observable<HttpResponse<any>> {
    if (data.id === 0) {
      return this.httpClient.post<ParamModelInterface>(
        `${environment.api}typepublic`,
        data,
        {
          observe: 'response'
        }
      );
    }
    return this.httpClient.put<ParamModelInterface>(
      `${environment.api}typepublic`,
      data,
      {
        observe: 'response'
      }
    );
  }

  public toggleStatus(id: number): Observable<HttpResponse<any>> {
    return this.httpClient.patch<any>(
      `${environment.api}typepublic/${id}`,
      {},
      {
        observe: 'response'
      }
    ).pipe(
      tap(() => {
        const param: TypePublicModel = this.datas.find((obj: TypePublicModel) => obj.getId() === id);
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
      `${environment.api}typepublic/${id}`,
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
      TypePublicService.httpClient.get<HttpResponse<any>>(
        `${environment.api}typepublic/${control.value}`,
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
