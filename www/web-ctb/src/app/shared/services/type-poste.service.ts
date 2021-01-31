import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class TypePosteService {

  constructor(
    private httpClient: HttpClient
  ) { }
}
