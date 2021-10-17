import { environment } from './../../../environments/environment';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Domain } from '../models/domain';
import { map, take, tap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { ParamModelInterface } from '../interfaces/param-model.interface';
import { FormControl } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class DomainService {

  private domains: Domain[] = [];

  private static httpClient: HttpClient;

  constructor(private httpClient: HttpClient) {
    DomainService.httpClient = this.httpClient;
    this.fetch().subscribe();
  }

  public getDomains(): Domain[] {
    return this.domains;
  }

  public getAll(): Domain[] {
    return this.domains;
  }

  public fetch(): Observable<any> {
    this.domains = [];
    return this.httpClient.get<Domain[]>(
      `${environment.api}domaine`
    ).pipe(
      take(1),
      map((results) => {
        results.map((result: Domain) => {
          this.domains.push(new Domain().deserialize(result));
        });
      })
    );
  }

  public save(data: ParamModelInterface): Observable<HttpResponse<any>> {
    if (data.id === 0) {
      return this.httpClient.post<ParamModelInterface>(
        `${environment.api}domaine`,
        data,
        {
          observe: 'response'
        }
      );
    }
    return this.httpClient.put<ParamModelInterface>(
      `${environment.api}domaine`,
      data,
      {
        observe: 'response'
      }
    );
  }

  public remove(id: number): Observable<HttpResponse<any>> {
    return this.httpClient.delete(
      `${environment.api}domaine/${id}`,
      {
        observe: 'response'
      }
    ).pipe(
      tap(() => {
        this.domains.splice(
          this.domains.findIndex((obj: any) => obj.id === id),
          1
        )
      })
    );
  }

  public toggleStatus(id: number): Observable<HttpResponse<any>> {
    return this.httpClient.patch<any>(
      `${environment.api}domaine/${id}`,
      {},
      {
        observe: 'response'
      }
    ).pipe(
      tap(() => {
        const domain: Domain = this.domains.find((obj: Domain) => obj.getId() === id);
        domain.setIsActive(!domain.isIsActive());
        this.domains.splice(
          this.domains.findIndex((obj: any) => obj.id === id),
          1,
          domain
        )
      })
    );
  }

  public alreadyExists(control: FormControl): Promise<any> {
    return new Promise((resolve: any) => {
      DomainService.httpClient.get<HttpResponse<any>>(
        `${environment.api}domaine/${control.value}`,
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
