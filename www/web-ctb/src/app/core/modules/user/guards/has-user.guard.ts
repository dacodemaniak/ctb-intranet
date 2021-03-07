import { UserModel } from './../../../../shared/models/user-model';
import { UserService } from './../services/user.service';
import { Injectable } from '@angular/core';
import { Router, CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class HasUserGuard implements CanActivate {

  public constructor(
    private userService: UserService,
    private router: Router
  ) {}

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
      return new Promise((resolve) => {
        this.userService.getUser().then((user: UserModel) => {
          if (user) {
            resolve(true);
          } else {
            this.router.navigate(['/', 'user', 'signin']);
            resolve(false);
          }
        });
      });
  }
}
