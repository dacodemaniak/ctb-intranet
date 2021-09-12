import { Observable, of } from 'rxjs';
import { UserService } from '../services/user.service';
import { Injectable } from '@angular/core';
import { Route, Resolve, ActivatedRoute, Router, ActivatedRouteSnapshot } from '@angular/router';
import { UserModel } from '../../../../shared/models/user-model';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class UserResolver implements Resolve<UserModel>{

  constructor(
      private route: ActivatedRoute,
      private router: Router,
      private service: UserService
  ) { }

  public resolve(snapshot: ActivatedRouteSnapshot): Observable<UserModel> {
    if (snapshot.params.id) {
      return this.service.one(+snapshot.params.id);
    }

    return of(new UserModel());
  }
}
