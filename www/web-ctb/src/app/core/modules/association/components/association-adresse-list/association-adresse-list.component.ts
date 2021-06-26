import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { AdresseModel } from './../../../../../shared/models/adresse-model';

@Component({
  selector: 'app-association-adresse-list',
  templateUrl: './association-adresse-list.component.html',
  styleUrls: ['./association-adresse-list.component.scss']
})
export class AssociationAdresseListComponent implements OnInit {
  public adresses: AdresseModel[];
  public adresseForm: FormGroup;
  public canAdd: boolean = false;
  public associationId: number;

  constructor(
    private route: ActivatedRoute,
    private formBuilder: FormBuilder
  ) { }

  ngOnInit(): void {
    this.associationId = +this.route.snapshot.params.id;
    this.route.data
      .subscribe((data: {adresses: AdresseModel[]}) => {
        this.adresses = data.adresses;
        this.canAdd = this.adresses.length < 2;
      });

    this.adresseForm = this.formBuilder.group({
      id: [
        '',
        [
          Validators.required
        ]
      ],
      isSiege: [
        '',
        [
          Validators.required
        ]
      ],
      email: [
        ''
      ],
      adresse1: [
        ''
      ],
      adresse2: [
        ''
      ],
      codePostal: [
        ''
      ],
      ville: [
        ''
      ],
    });
  }

  public add(): void {
    this.hydrateForm(new AdresseModel());
  }

  public hydrateForm(adresse: AdresseModel): void {
    console.log(`Hydrate : ${JSON.stringify(adresse)}`);
    Object.keys(this.adresseForm.controls).forEach((key: string) => {
      if (adresse.hasOwnProperty(key)) {
        this.adresseForm.controls[key].setValue(adresse[key]);
      }

      // Check if already a Siege address exists
      if (this.adresses.filter((address: AdresseModel) => address.getIsSiege()).length) {
        this.adresseForm.controls.isSiege.setValue(adresse.getIsSiege());
        this.adresseForm.controls.isSiege.disable();
      }

      if (adresse.getId()) {
        this.adresseForm.controls.id.setValue(adresse.getId());
        this.adresseForm.controls.id.setValidators(Validators.required);
        this.adresseForm.controls.codePostal.enable();
        this.adresseForm.controls.ville.enable();
        this.adresseForm.removeControl('searchForm');
      } else {
        this.adresseForm.controls.id.clearValidators();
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
        this.adresseForm.addControl('searchForm', searchForm);
        this.adresseForm.controls.codePostal.disable();
        this.adresseForm.controls.ville.disable();
      }
    });
  }

  public updateAdresse(adresse: any): void {
    const index: number = this.adresses.findIndex((obj: any) => obj.id === adresse.id);
    if (index !== -1) {
      this.adresses[index] = adresse;
    } else {
      this.adresses.push(adresse);
    }
    // Reset form as done
    this.adresseForm.reset();
    this.canAdd = this.adresses.length < 2;
  }

}
