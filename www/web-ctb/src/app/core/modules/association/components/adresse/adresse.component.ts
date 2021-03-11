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

  public get c(): any {
    return this.form.controls;
  }

  public receiveCity(cityValue: any): void {
    this.cityValue = cityValue;
  }

  public validate(): void {
    const adresse: AdresseModel = new AdresseModel().deserialize(this.form.value);
    // Add CP and City
    adresse.setCodePostal(this.cityValue.zipCode);
    adresse.setVille(this.cityValue.name);
    console.log(`About to emit : ${JSON.stringify(adresse)}`);
    this.adresseData.emit(adresse);
    this.form.reset();
  }

}
