import { Observable, of } from 'rxjs';
import { BenevoleService } from './../services/benevole.service';
import { Injectable } from '@angular/core';
import { Route, Resolve, ActivatedRoute, Router, ActivatedRouteSnapshot } from '@angular/router';
import { BenevoleModel } from './../../../../shared/models/benevole-model';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class BenevoleResolver implements Resolve<BenevoleModel>{

  constructor(
      private route: ActivatedRoute,
      private router: Router,
      private service: BenevoleService
  ) { }

  public resolve(snapshot: ActivatedRouteSnapshot): Observable<BenevoleModel> {
    if (snapshot.params.id) {
      return this.service.one(+snapshot.params.id);
    }

    return of(new BenevoleModel());
  }
}
