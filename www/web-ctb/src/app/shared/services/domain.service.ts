import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Domain } from '../models/domain';

@Injectable({
  providedIn: 'root'
})
export class DomainService {

  private domains: Domain[];

  constructor(private httpClient: HttpClient) { }

  public fetch(): void {

  }
}
