import { environment } from './../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Domain } from '../models/domain';
import { map, take } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DomainService {

  private domains: Domain[] = [];

  constructor(private httpClient: HttpClient) {
    this.fetch();
  }

  public getDomains(): Domain[] {
    return this.domains;
  }

  public fetch(): Observable<any> {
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
}
