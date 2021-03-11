import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { AdresseModel } from './../../../../../shared/models/adresse-model';

@Component({
  selector: 'app-adresse',
  templateUrl: './adresse.component.html',
  styleUrls: ['./adresse.component.scss']
})
export class AdresseComponent implements OnInit {
  @Input() public form: FormGroup;
  @Output() adresseData: EventEmitter<AdresseModel> = new EventEmitter();

  private cityValue: any;

  constructor(
    private formBuilder: FormBuilder
  ) { }

  ngOnInit(): void {
    this.addSearchForm();
  }

  public get c(): any {
    return this.form.controls;
  }

  public receiveCity(cityValue: any): void {
    this.form.controls.codePostal.setValue(cityValue.zipCode);
    this.form.controls.ville.setValue(cityValue.name);
  }

  public validate(): void {
    const adresse: AdresseModel = new AdresseModel().deserialize(this.form.value);
    const rawValues: any = this.form.getRawValue();
    console.log(`Raws : ${JSON.stringify(rawValues)}`);
    adresse.setCodePostal(rawValues.codePostal);
    adresse.setVille(rawValues.ville);
    console.log(`About to send : ${JSON.stringify(adresse)}`);
    this.adresseData.emit(adresse);
    this.form.reset();
    this.form.removeControl('searchForm');
    this.addSearchForm();
  }

  private addSearchForm(): void {
      // Add city search component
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
      this.form.addControl('searchForm', searchForm);
  }
}
