import { Injectable } from '@angular/core';

import { environment } from './../../../../../environments/environment';
import { HttpClient, HttpResponse } from '@angular/common/http';

import { Observable } from 'rxjs';
import { map, take, tap } from 'rxjs/operators';

import { NiveauEtudeModel } from './../../../../shared/models/niveau-etude-model';
import { ParamModelInterface } from 'src/app/shared/interfaces/param-model.interface';
import { FormControl } from '@angular/forms';


@Injectable({
  providedIn: 'root'
})
export class NiveauEtudeService {
  private niveaux: NiveauEtudeModel[] = [];
  private static httpClient: HttpClient;

  constructor(private httpClient: HttpClient) {
    NiveauEtudeService.httpClient = this.httpClient;

    this.fetch().subscribe();
  }

  public getAll(): NiveauEtudeModel[] {
    return this.niveaux;
  }

  public fetch(): Observable<any> {
    return this.httpClient.get<NiveauEtudeModel[]>(
      `${environment.api}niveau`
    ).pipe(
      take(1),
      map((results) => {
        results.map((result: NiveauEtudeModel) => {
          this.niveaux.push(new NiveauEtudeModel().deserialize(result));
        });
      })
    );
  }

  public save(data: ParamModelInterface): Observable<HttpResponse<any>> {
    if (data.id === 0) {
      return this.httpClient.post<ParamModelInterface>(
        `${environment.api}niveau`,
        data,
        {
          observe: 'response'
        }
      );
    }
    return this.httpClient.put<ParamModelInterface>(
      `${environment.api}niveau`,
      data,
      {
        observe: 'response'
      }
    );
  }

  public toggleStatus(id: number): Observable<HttpResponse<any>> {
    return this.httpClient.patch<any>(
      `${environment.api}niveau/${id}`,
      {},
      {
        observe: 'response'
      }
    ).pipe(
      tap(() => {
        const param: NiveauEtudeModel = this.niveaux.find((obj: NiveauEtudeModel) => obj.getId() === id);
        param.setIsActive(!param.isIsActive());
        this.niveaux.splice(
          this.niveaux.findIndex((obj: any) => obj.id === id),
          1,
          param        
        )
      })
    );
  }

  public remove(id: number): Observable<HttpResponse<any>> {
    return this.httpClient.delete(
      `${environment.api}niveau/${id}`,
      {
        observe: 'response'
      }
    ).pipe(
      tap(() => {
        this.niveaux.splice(
          this.niveaux.findIndex((obj: any) => obj.id === id),
          1
        )
      })
    );
  }

  public alreadyExists(control: FormControl): Promise<any> {
    return new Promise((resolve: any) => {
      NiveauEtudeService.httpClient.get<HttpResponse<any>>(
        `${environment.api}niveau/${control.value}`,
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
