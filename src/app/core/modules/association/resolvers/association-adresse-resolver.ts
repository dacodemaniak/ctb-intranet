import { Observable } from 'rxjs';
import { AdresseService } from '../../../../shared/services/adresse.service';
import { Injectable } from '@angular/core';
import { Route, Resolve, ActivatedRoute, Router, ActivatedRouteSnapshot } from '@angular/router';
import { AdresseModel } from '../../../../shared/models/adresse-model';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AssociationAdresseResolver implements Resolve<AdresseModel[]>{

  constructor(
      private route: ActivatedRoute,
      private router: Router,
      private adresseService: AdresseService
  ) { }

  public resolve(snapshot: ActivatedRouteSnapshot): Observable<AdresseModel[]> {
    return this.adresseService.byAssociation(+snapshot.params.id);
  }
}
