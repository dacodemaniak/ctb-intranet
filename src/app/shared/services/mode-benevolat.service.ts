import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';

import { Observable } from 'rxjs';
import { take, map, tap } from 'rxjs/operators';

import { ModeBenevolatModel } from '../models/mode-benevolat-model';

import { environment } from '../../../environments/environment';
import { FormControl } from '@angular/forms';
import { ParamModelInterface } from '../interfaces/param-model.interface';

@Injectable({
  providedIn: 'root'
})
export class ModeBenevolatService {

  private static httpClient: HttpClient;

  private modes: ModeBenevolatModel[] = [];

  constructor(
    private httpClient: HttpClient
  ) {
    ModeBenevolatService.httpClient = this.httpClient;
    this.fetch().subscribe();
  }

  public getAll(): ModeBenevolatModel[] {
    return this.modes;
  }

  public fetch(): Observable<any> {
    return this.httpClient.get<ModeBenevolatModel[]>(
      `${environment.api}modebenevolat`
    ).pipe(
      take(1),
      map((results) => {
        results.map((result: ModeBenevolatModel) => {
          this.modes.push(new ModeBenevolatModel().deserialize(result));
        });
      })
    );
  }

  public all(): Observable<ModeBenevolatModel[]> {
    return this.httpClient.get<any>(
      `${environment.api}modebenevolat`
    ).pipe(
      take(1),
      map((response: any) => {
          return response.map((mode) => {
            return new ModeBenevolatModel().deserialize(mode);
          });
      })
    );
  }

  public save(data: ParamModelInterface): Observable<HttpResponse<any>> {
    if (data.id === 0) {
      return this.httpClient.post<ParamModelInterface>(
        `${environment.api}modebenevolat`,
        data,
        {
          observe: 'response'
        }
      );
    }
    return this.httpClient.put<ParamModelInterface>(
      `${environment.api}modebenevolat`,
      data,
      {
        observe: 'response'
      }
    );
  }

  public toggleStatus(id: number): Observable<HttpResponse<any>> {
    return this.httpClient.patch<any>(
      `${environment.api}modebenevolat/${id}`,
      {},
      {
        observe: 'response'
      }
    ).pipe(
      tap(() => {
        const param: ModeBenevolatModel = this.modes.find((obj: ModeBenevolatModel) => obj.getId() === id);
        param.setIsActive(!param.isIsActive());
        this.modes.splice(
          this.modes.findIndex((obj: any) => obj.id === id),
          1,
          param        
        )
      })
    );
  }

  public remove(id: number): Observable<HttpResponse<any>> {
    return this.httpClient.delete(
      `${environment.api}modebenevolat/${id}`,
      {
        observe: 'response'
      }
    ).pipe(
      tap(() => {
        this.modes.splice(
          this.modes.findIndex((obj: any) => obj.id === id),
          1
        )
      })
    );
  }

  public alreadyExists(control: FormControl): Promise<any> {
    return new Promise((resolve: any) => {
      ModeBenevolatService.httpClient.get<HttpResponse<any>>(
        `${environment.api}modebenevolat/${control.value}`,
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
