import { Observable, of } from 'rxjs';
import { AssociationService } from './../../../../shared/services/association.service';
import { Injectable } from '@angular/core';
import { Route, Resolve, ActivatedRoute, Router, ActivatedRouteSnapshot } from '@angular/router';
import { AssociationModel } from './../../../../shared/models/association-model';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AssociationResolver implements Resolve<AssociationModel>{

  constructor(
      private route: ActivatedRoute,
      private router: Router,
      private associationService: AssociationService
  ) { }

  public resolve(snapshot: ActivatedRouteSnapshot): Observable<AssociationModel> {
    if (snapshot.data.id) {
      console.log(`Fetching association : ${+snapshot.data.id}`);
      return this.associationService.byId(+snapshot.data.id);
    }

    return of(new AssociationModel());
  }
}
