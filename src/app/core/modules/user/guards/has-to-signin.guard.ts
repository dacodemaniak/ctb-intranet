import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';

import { UserService } from './../services/user.service';
import { UserModel } from './../../../../shared/models/user-model';

@Injectable({
  providedIn: 'root'
})
export class HasToSigninGuard implements CanActivate {
  public constructor(
    private service: UserService,
    private router: Router
  ) {}

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    return new Promise((resolve) => {
      const user$: BehaviorSubject<UserModel | null> = this.service.getUser$();
      const user: UserModel | null = user$.getValue();

      if (user) {
        this.router.navigate(['/', 'association']);
        resolve(false);
      } else {
        resolve(true);
      }
    });
  }
}
