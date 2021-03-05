import { UserModel } from './../../../../shared/models/user-model';
import { UserService } from './../services/user.service';
import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, Router } from '@angular/router';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class HasAccessGuard implements CanActivate {
  public constructor(
    private userService: UserService,
    private router: Router
  ) {}

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    return new Promise((resolve) => {
      this.userService.getUser().then((user: UserModel) => {
        if (user.getIsAdmin() || user.getAssociation() === null) {
          resolve(true);
        } else {
          if (next.paramMap.get('id') && +next.paramMap.get('id') === this.userService.getUser().getAssociation().getId() ) {
            resolve(true);
          } else {
            resolve(false);
          }
        }
      });
    });
  }

}
