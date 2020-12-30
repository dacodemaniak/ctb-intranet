import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from './../../../environments/environment';
import { ContactModel } from '../models/contact-model';
import { map, take } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ContactService {

  constructor(
    private httpClient: HttpClient,
  ) { }

  public byAssociation(id: number): Observable<ContactModel[]> {
    return this.httpClient.get<any>(
      `${environment.api}contact/association/${id}`
    ).pipe(
      take(1),
      map((response: any) => {
          const contacts: ContactModel[] = [];
          response.forEach(contact => {
            contacts.push(new ContactModel().deserialize(contact));
          });
          return contacts;
      })
    );
  }

  public save(contact: ContactModel): Observable<any> {
    return this.httpClient.post<ContactModel>(
      `${environment.api}contact/association`,
      contact
    );
  }
}
