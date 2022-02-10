import { UserPasswordUpdateDto } from './../helpers/dto/user-password-update-dto';
import { AccountAddDtoInterface } from './../helpers/interfaces/account-add.dto';
import { UserAddDtoInterface } from './../helpers/interfaces/user-add.dto';
import { UserModel } from './../../../../shared/models/user-model';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { environment } from './../../../../../environments/environment';
import { APP_INITIALIZER, Injectable } from '@angular/core';
import { HttpClient, HttpEvent, HttpHeaders, HttpResponse } from '@angular/common/http';
import { map, take } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private user: UserModel;
  private user$: BehaviorSubject<UserModel | null> = new BehaviorSubject<UserModel | null>(null);
  private rememberMe: boolean = false;

  constructor(
    private httpClient: HttpClient,
  ) {
    this.checkUser();
  }

  public signin(formData: any): Observable<any> {

    const headers: HttpHeaders = new HttpHeaders().set('X-Credential', formData.password);

    this.rememberMe = formData.rememberMe;

    return this.httpClient.get<any>(
      `${environment.api}user/${formData.username}`,
      {
        headers,
        observe: 'response'
      }
    );
  }

  public all(): Observable<UserModel[]> {
    return this.httpClient.get<UserModel[]>(
      `${environment.api}user`
    ).pipe(
      take(1),
      map((users: UserModel[]) => {
        return users.map((user) => new UserModel().deserialize(user));
      })
    );
  }

  public one(id: number): Observable<UserModel> {
    return this.httpClient.get<UserModel>(
      `${environment.api}user/single/${id}`
    ).pipe(
      take(1),
      map((user: any) => {
        return new UserModel().deserialize(user);
      })
    );
  }

  public update(dto: any): Observable<HttpResponse<any>> {
    return this.httpClient.put<any>(
      `${environment.api}user`,
      dto,
      {
        observe: 'response'
      }
    );
  }

  public getUser(): Promise<UserModel> {
    return new Promise((resolve) => {
      if (this.user) {
        resolve(this.user);
      } else {
        resolve(this.checkUser().toPromise());
      }
    });
  }

  public getUser$(): BehaviorSubject<UserModel | null> {
    return this.user$;
  }

  public setUser(): void {
    this.user$.next(this.user);
  }

  public register(dto: UserAddDtoInterface): any {
    return this.httpClient.post<UserAddDtoInterface>(
      `${environment.api}user`,
      dto
    );
  }

  public updatePassword(dto: UserPasswordUpdateDto): any {
    return this.httpClient.patch(
      `${environment.api}user`,
      dto
    );
  }

  public accountRegister(dto: {user: AccountAddDtoInterface}): any {
    return this.httpClient.post<{user: AccountAddDtoInterface}>(
      `${environment.api}user/account`,
      dto
    );
  }
  public setAuthentication(user: UserModel): void {
    sessionStorage.setItem('auth-token', user.getToken());
    if (this.rememberMe) {
      localStorage.setItem('auth-token', user.getToken());
    }

    this.user = user;
    this.setUser();
  }

  public removeAuthentication(): void {
    sessionStorage.removeItem('auth-token');
    this.user = null;
    this.setUser();
  }

  public isAuthenticated(): boolean {
    return sessionStorage.getItem('auth-token') !== null || false;
  }

  private checkUser(): Observable<UserModel> {
    
    if (sessionStorage.getItem('auth-token') !== null) {
      
      const headers: HttpHeaders = new HttpHeaders().set('Authorization', `Bearer ${sessionStorage.getItem('auth-token')}`);
      return this.httpClient.get<UserModel>(
        `${environment.api}authorization`,
        {
          headers
        }
      )
      .pipe(
        take(1),
        map((user: UserModel) => {
          console.log(`Checking for current auth user`);
          this.user = new UserModel().deserialize(user);
          this.setUser();
          return this.user;
        })
      );
    }
    return of(null);
  }

  public init(): Promise<void> {
    return new Promise((resolve: any) => {
      const token: string | null = localStorage.getItem('auth-token');
      if (token) {
        this.httpClient.post<any>(
          `${environment.api}silenttoken`,
          {token},
          {
            observe: 'response'
          }
        ).pipe(
          take(1)
        ).subscribe((response: HttpResponse<any>) => {
          if (response.status === 200) {
            this.user = new UserModel().deserialize(response.body);
            this.setUser();
          }
          resolve(null);
        });
      } else {
        resolve(null);
      }
    })
  }

  public static initializerFactory(me: UserService): { (): Promise<void> } {
    return (): Promise<void> => {
      return me.init();
    }
  }
}

export const rememberMeProvider = {
  provide: APP_INITIALIZER,
  useFactory: UserService.initializerFactory,
  deps: [
    UserService
  ],
  multi: true
}
