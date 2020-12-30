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
        console.log(`Contacts : ${JSON.stringify(data.contacts)}`);
        this.contacts = data.contacts;
      });

    this.contactForm = this.formBuilder.group({
      id: [],
      nom: [],
      prenom: [],
      email: [],
      telephoneFixe: [],
      telephoneMobile: [],
      adresse1: [],
      adresse2: [],
      siteWeb: [],
      codePostal: [],
      ville: []
    });

    const searchForm = this.formBuilder.group({
      zipOrName: [
        '',
        Validators.compose([
          Validators.required,
          Validators.minLength(2)
        ])
      ],
      zipCode: [
        {value: '', disabled: true},
      ],
      name: [
        {value: '', disabled: true},
      ]
    });
    this.contactForm.addControl('searchForm', searchForm);
  }

  public hydrateForm(contact: ContactModel): void {
    Object.keys(this.contactForm.controls).forEach((key: string) => {
      if (contact.hasOwnProperty(key)) {
        this.contactForm.controls[key].setValue(contact[key]);
      }
    });
  }

}
