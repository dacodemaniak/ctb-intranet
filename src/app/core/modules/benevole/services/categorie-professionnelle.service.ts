import { ParamModelInterface } from './../../../../shared/interfaces/param-model.interface';
import { Injectable } from '@angular/core';
import { environment } from './../../../../../environments/environment';
import { HttpClient, HttpResponse } from '@angular/common/http';

import { Observable } from 'rxjs';
import { map, take, tap } from 'rxjs/operators';

import { CategorieProfessionnelleModel } from '../../../../shared/models/categorie-professionnelle-model';
import { FormControl } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class CategorieProfessionnelleService {

  private static httpClient: HttpClient;

  private categories: CategorieProfessionnelleModel[] = [];

  constructor(private httpClient: HttpClient) {
    CategorieProfessionnelleService.httpClient = this.httpClient;

    this.fetch().subscribe();
  }

  public getAll(): CategorieProfessionnelleModel[] {
    return this.categories;
  }

  public fetch(): Observable<any> {
    return this.httpClient.get<CategorieProfessionnelleModel[]>(
      `${environment.api}categorieprofessionnelle`
    ).pipe(
      take(1),
      map((results) => {
        results.map((result: CategorieProfessionnelleModel) => {
          this.categories.push(new CategorieProfessionnelleModel().deserialize(result));
        });
      })
    );
  }

  public save(data: ParamModelInterface): Observable<HttpResponse<any>> {
    if (data.id === 0) {
      return this.httpClient.post<ParamModelInterface>(
        `${environment.api}categorieprofessionnelle`,
        data,
        {
          observe: 'response'
        }
      );
    }
    return this.httpClient.put<ParamModelInterface>(
      `${environment.api}categorieprofessionnelle`,
      data,
      {
        observe: 'response'
      }
    );
  }

  public toggleStatus(id: number): Observable<HttpResponse<any>> {
    return this.httpClient.patch<any>(
      `${environment.api}categorieprofessionnelle/${id}`,
      {},
      {
        observe: 'response'
      }
    ).pipe(
      tap(() => {
        const param: CategorieProfessionnelleModel = this.categories.find((obj: CategorieProfessionnelleModel) => obj.getId() === id);
        param.setIsActive(!param.isIsActive());
        this.categories.splice(
          this.categories.findIndex((obj: any) => obj.id === id),
          1,
          param        
        )
      })
    );
  }

  public remove(id: number): Observable<HttpResponse<any>> {
    return this.httpClient.delete(
      `${environment.api}categorieprofessionnelle/${id}`,
      {
        observe: 'response'
      }
    ).pipe(
      tap(() => {
        this.categories.splice(
          this.categories.findIndex((obj: any) => obj.id === id),
          1
        )
      })
    );
  }


  public alreadyExists(control: FormControl): Promise<any> {
    return new Promise((resolve: any) => {
      CategorieProfessionnelleService.httpClient.get<HttpResponse<any>>(
        `${environment.api}categorieprofessionnelle/${control.value}`,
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
