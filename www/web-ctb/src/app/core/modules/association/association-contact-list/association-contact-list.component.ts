import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ContactModel } from './../../../../shared/models/contact-model';

@Component({
  selector: 'app-association-contact-list',
  templateUrl: './association-contact-list.component.html',
  styleUrls: ['./association-contact-list.component.scss']
})
export class AssociationContactListComponent implements OnInit {

  public contacts: ContactModel[];
  public contactForm: FormGroup;
  public canAdd: boolean = false;
  public associationId: number;

  constructor(
    private route: ActivatedRoute,
    private formBuilder: FormBuilder
  ) { }

  ngOnInit(): void {
    this.associationId = +this.route.snapshot.params.id;

    this.route.data
      .subscribe((data: {contacts: ContactModel[]}) => {
        this.contacts = data.contacts;
        this.canAdd = this.contacts.length < 2;
      });

    this.contactForm = this.formBuilder.group({
      id: [
        ''
      ],
      nom: [
        '',
        [
          Validators.required
        ]
      ],
      prenom: [
        ''
      ],
      email: [
        ''
      ],
      telephoneFixe: [
        ''
      ],
      telephoneMobile: [
        ''
      ],
    });
  }

  public add(): void {
    this.hydrateForm(new ContactModel());
  }

  public hydrateForm(contact: ContactModel): void {
    Object.keys(this.contactForm.controls).forEach((key: string) => {
      if (contact.hasOwnProperty(key)) {
        this.contactForm.controls[key].setValue(contact[key]);
      }
    });

    if (contact.getId()) {
      console.log(`Contact with id : ${JSON.stringify(contact.getId())}`);
      this.contactForm.controls.id.setValidators(Validators.required);
      this.contactForm.controls.id.setValue(contact.getId());
    } else {
      console.log(`Contact without id : ${JSON.stringify(contact)}`);
      this.contactForm.controls.id.clearValidators();
      this.contactForm.controls.id.setValue('');
    }
  }

  public updateContact(contact: any): void {
    const index: number = this.contacts.findIndex((obj: any) => obj.id === contact.id);
    if (index !== -1) {
      this.contacts[index] = contact;
    } else {
      this.contacts.push(contact);
    }
  }

  public removeContact(id: number): void {
    const index: number = this.contacts.findIndex((obj: any) => obj.id === id);
    if (index !== -1) {
      this.contacts.splice(index, 1);
    }
  }
}
