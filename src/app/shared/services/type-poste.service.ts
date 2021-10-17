import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';

import { Observable } from 'rxjs';
import { take, map, tap } from 'rxjs/operators';

import { TypePosteModel } from './../models/type-poste-model';

import { environment } from './../../../environments/environment';
import { ParamModelInterface } from '../interfaces/param-model.interface';
import { FormControl } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class TypePosteService {

  private datas: TypePosteModel[] = [];

  private static httpClient: HttpClient;

  constructor(
    private httpClient: HttpClient
  ) {
    TypePosteService.httpClient = this.httpClient;
    this.fetch().subscribe();
  }

  public getAll(): TypePosteModel[] {
    return this.datas;
  }

  public fetch(): Observable<any> {
    return this.httpClient.get<TypePosteModel[]>(
      `${environment.api}typeposte`
    ).pipe(
      take(1),
      map((results) => {
        results.map((result: TypePosteModel) => {
          this.datas.push(new TypePosteModel().deserialize(result));
        });
      })
    );
  }

  public all(): Observable<TypePosteModel[]> {
    return this.httpClient.get<any>(
      `${environment.api}typeposte`
    ).pipe(
      take(1),
      map((response: any) => {
          return response.map((typePoste) => {
            return new TypePosteModel().deserialize(typePoste);
          });
      })
    );
  }

  public save(data: ParamModelInterface): Observable<HttpResponse<any>> {
    if (data.id === 0) {
      return this.httpClient.post<ParamModelInterface>(
        `${environment.api}typeposte`,
        data,
        {
          observe: 'response'
        }
      );
    }
    return this.httpClient.put<ParamModelInterface>(
      `${environment.api}typeposte`,
      data,
      {
        observe: 'response'
      }
    );
  }

  public toggleStatus(id: number): Observable<HttpResponse<any>> {
    return this.httpClient.patch<any>(
      `${environment.api}typeposte/${id}`,
      {},
      {
        observe: 'response'
      }
    ).pipe(
      tap(() => {
        const param: TypePosteModel = this.datas.find((obj: TypePosteModel) => obj.getId() === id);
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
      `${environment.api}typeposte/${id}`,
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
      TypePosteService.httpClient.get<HttpResponse<any>>(
        `${environment.api}typeposte/${control.value}`,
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
