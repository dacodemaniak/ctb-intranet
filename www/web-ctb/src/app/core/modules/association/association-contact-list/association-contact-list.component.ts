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

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private formBuilder: FormBuilder
  ) { }

  ngOnInit(): void {
    this.route.data
      .subscribe((data: {contacts: ContactModel[]}) => {
        this.contacts = data.contacts;
      });

    this.contactForm = this.formBuilder.group({
      id: [
        '',
        [
          Validators.required
        ]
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
      adresse1: [
        ''
      ],
      adresse2: [
        ''
      ],
      siteWeb: [
        ''
      ],
      codePostal: [
        ''
      ],
      ville: [
        ''
      ]
    });
  }

  public hydrateForm(contact: ContactModel): void {
    Object.keys(this.contactForm.controls).forEach((key: string) => {
      if (contact.hasOwnProperty(key)) {
        this.contactForm.controls[key].setValue(contact[key]);
      }
    });
  }

  public updateContact(contact: any): void {
    const index: number = this.contacts.findIndex((obj: any) => obj.id === contact.id);
    this.contacts[index] = contact;
  }
}
