import { UserService } from './../services/user.service';
import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, Router } from '@angular/router';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class IsAdminGuard implements CanActivate {

  public constructor(
    private userService: UserService,
    private router: Router
  ) {}

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
      return new Promise<boolean>((resolve) => {
        this.userService.getUser().then((user) => {
          if (!user) {
            resolve(false);
          } else {
            if (user.getIsAdmin()) {
              resolve(true);
            } else {
              resolve(false);
              if (user.getAssociation()) {
                this.router.navigate(['/', 'association', 'update', user.getAssociation().getId()]);
              } else {
                this.router.navigate(['/']);
              }
            }
          }
        });
      });
  }
}
