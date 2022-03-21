import { Injectable } from '@angular/core';

import { environment } from './../../../../../environments/environment';
import { HttpClient, HttpResponse } from '@angular/common/http';

import { Observable } from 'rxjs';
import { map, take, tap } from 'rxjs/operators';

import { PrescripteurModel } from './../../../../shared/models/prescripteur-model';
import { ParamModelInterface } from 'src/app/shared/interfaces/param-model.interface';
import { FormControl } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class PrescripteurService {

  private prescripteurs: PrescripteurModel[] = [];

  private static httpClient: HttpClient;

  constructor(private httpClient: HttpClient) {
    PrescripteurService.httpClient = this.httpClient;

    this.fetch().subscribe();
  }

  public getAll(): PrescripteurModel[] {
    return this.prescripteurs;
  }

  public fetch(): Observable<any> {
    return this.httpClient.get<PrescripteurModel[]>(
      `${environment.api}prescripteur`
    ).pipe(
      take(1),
      map((results) => {
        results.map((result: PrescripteurModel) => {
          this.prescripteurs.push(new PrescripteurModel().deserialize(result));
        });
      })
    );
  }

  public findAll(): Observable<PrescripteurModel[]> {
    return this.httpClient.get<PrescripteurModel[]>(
      `${environment.api}prescripteur`
    ).pipe(
      take(1),
      map((results) => {
        return results.map((result: PrescripteurModel) => {
          return new PrescripteurModel().deserialize(result);
        });
      })
    );
  }

  public toggleStatus(id: number): Observable<HttpResponse<any>> {
    return this.httpClient.patch<any>(
      `${environment.api}prescripteur/${id}`,
      {},
      {
        observe: 'response'
      }
    ).pipe(
      tap(() => {
        const param: PrescripteurModel = this.prescripteurs.find((obj: PrescripteurModel) => obj.getId() === id);
        param.setIsActive(!param.isIsActive());
        this.prescripteurs.splice(
          this.prescripteurs.findIndex((obj: any) => obj.id === id),
          1,
          param        
        )
      })
    );
  }

  public remove(id: number): Observable<HttpResponse<any>> {
    return this.httpClient.delete(
      `${environment.api}prescripteur/${id}`,
      {
        observe: 'response'
      }
    ).pipe(
      tap(() => {
        this.prescripteurs.splice(
          this.prescripteurs.findIndex((obj: any) => obj.id === id),
          1
        )
      })
    );
  }
  
  public save(data: ParamModelInterface): Observable<HttpResponse<any>> {
    if (data.id === 0) {
      return this.httpClient.post<ParamModelInterface>(
        `${environment.api}prescripteur`,
        data,
        {
          observe: 'response'
        }
      );
    }
    return this.httpClient.put<ParamModelInterface>(
      `${environment.api}prescripteur`,
      data,
      {
        observe: 'response'
      }
    );
  }

  public alreadyExists(control: FormControl): Promise<any> {
    return new Promise((resolve: any) => {
      PrescripteurService.httpClient.get<HttpResponse<any>>(
        `${environment.api}prescripteur/${control.value}`,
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
