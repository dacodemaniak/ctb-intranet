import { Observable } from 'rxjs';
import { ContactService } from '../../../../shared/services/contact.service';
import { Injectable } from '@angular/core';
import { Route, Resolve, ActivatedRoute, Router, ActivatedRouteSnapshot } from '@angular/router';
import { ContactModel } from '../../../../shared/models/contact-model';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AssociationContactResolver implements Resolve<ContactModel[]>{

  constructor(
      private route: ActivatedRoute,
      private router: Router,
      private contactService: ContactService
  ) { }

  public resolve(snapshot: ActivatedRouteSnapshot): Observable<ContactModel[]> {
    return this.contactService.byAssociation(+snapshot.params.id);
  }
}
