import { Observable, of } from 'rxjs';
import { AccueillantService } from './../services/accueillant.service';
import { Injectable } from '@angular/core';
import { Route, Resolve, ActivatedRoute, Router, ActivatedRouteSnapshot } from '@angular/router';
import { AccueillantModel } from '../../../../shared/models/accueillant-model';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AccueillantResolver implements Resolve<AccueillantModel>{

  constructor(
      private route: ActivatedRoute,
      private router: Router,
      private service: AccueillantService
  ) { }

  public resolve(snapshot: ActivatedRouteSnapshot): Observable<AccueillantModel> {
    if (snapshot.params.id) {
      return this.service.one(+snapshot.params.id);
    }

    return of(new AccueillantModel());
  }
}
