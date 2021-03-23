import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { AdresseModel } from './../../../../../shared/models/adresse-model';

@Component({
  selector: 'app-adresse',
  templateUrl: './adresse.component.html',
  styleUrls: ['./adresse.component.scss']
})
export class AdresseComponent implements OnInit {

  private searchForm: FormGroup;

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

    this.searchForm.controls.zipOrName.setValidators(
      [
        Validators.required,
        Validators.minLength(2)
      ]
    );

    // Reset value forms
    Object.keys(this.form.controls).forEach(key => {
      if (key !== 'searchForm') {
        this.form.controls[key].setValue('');
      }
    });

    Object.keys(this.searchForm.controls).forEach(key => {
      this.searchForm.controls[key].setValue('');
    });
  }

  private addSearchForm(): void {
    const validators: any[] = [
      Validators.required,
      Validators.minLength(2)
    ];
    // Add city search component
    this.searchForm = this.formBuilder.group({
      zipOrName: [
        ''
      ],
      zipCode: [
        {value: '', disabled: true},
      ],
      name: [
        {value: '', disabled: true},
      ]
    });

    if (this.c.adresse1.value !== '') {
      this.searchForm.controls.zipOrName.setValidators(validators);
    }
    this.form.addControl('searchForm', this.searchForm);
  }
}
