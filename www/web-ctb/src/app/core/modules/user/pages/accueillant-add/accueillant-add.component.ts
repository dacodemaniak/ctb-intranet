import { ToolbarTitleService } from './../../../../../shared/services/toolbar-title.service';
import { AccueillantModel } from './../../../../../shared/models/accueillant-model';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { GreaterThan } from './../../validators/greater-than.validator';
import { Component, OnInit } from '@angular/core';

import { fields } from './../../../../../shared/decorators/model-decorators';
@Component({
  selector: 'app-accueillant-add',
  templateUrl: './accueillant-add.component.html',
  styleUrls: ['./accueillant-add.component.scss']
})
export class AccueillantAddComponent implements OnInit {
  public form: FormGroup;
  private model: AccueillantModel;

  constructor(
    private formBuilder: FormBuilder,
    private toolbarTitleService: ToolbarTitleService
  ) { }

  public get c(): any {
    return this.form.controls;
  }

  ngOnInit(): void {
    this.toolbarTitleService.setTitle('Créer une fiche Bénévole');

    this.form = this.formBuilder.group({});

    this.model = new AccueillantModel();

    fields.forEach((control: FormControl, name: string) => {
      if (name.startsWith('AccueillantModel')) {
        name = name.split('-')[1];
        // Sets the default value from the model
        control.setValue(this.model[name]);
        this.form.addControl(name, control);
      }
    });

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

    // Sets greater than validator
    this.form.setValidators([
      GreaterThan(this.c.entree, this.c.sortie)
    ]);
  }

  public receiveCity(cityValue: any): void {
    this.form.controls.codePostal.setValue(cityValue.zipCode);
    this.form.controls.ville.setValue(cityValue.name);
  }

  public validate(): void {}

}
