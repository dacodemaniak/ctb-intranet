import { UserModel } from './../../../../shared/models/user-model';
import { Observable } from 'rxjs';
import { environment } from './../../../../../environments/environment';
import { Injectable } from '@angular/core';
import { HttpClient, HttpEvent, HttpHeaders, HttpResponse } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private user: UserModel;

  constructor(
    private httpClient: HttpClient,
  ) { }

  public signin(formData: any): Observable<any> {

    const headers: HttpHeaders = new HttpHeaders().set('X-Credential', formData.password);

    return this.httpClient.get<any>(
      `${environment.api}user/${formData.username}`,
      {
        headers,
        observe: 'response'
      }
    );
  }

  public getUser(): UserModel {
    return this.user;
  }

  public setAuthentication(user: UserModel): void {
    sessionStorage.setItem('auth-token', user.getToken());
    this.user = user;
  }

  public removeAuthentication(): void {
    sessionStorage.removeItem('auth-token');
    this.user = null;
  }

  public isAuthenticated(): boolean {
    return sessionStorage.getItem('auth-token') !== null || false;
  }
}
