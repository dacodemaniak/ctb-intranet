import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { HttpResponse } from '@angular/common/http';
import { AccueillantService } from './../../services/accueillant.service';
import { ToolbarTitleService } from './../../../../../shared/services/toolbar-title.service';
import { AccueillantModel } from './../../../../../shared/models/accueillant-model';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { GreaterThan } from './../../validators/greater-than.validator';
import { Component, OnInit } from '@angular/core';

import { fields } from './../../../../../shared/decorators/model-decorators';
import { take } from 'rxjs/operators';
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
    private toolbarTitleService: ToolbarTitleService,
    private accueillantService: AccueillantService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    console.log(`I'm add component`);
  }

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

    // Sets async unique validator on code
    this.form.controls.code.setAsyncValidators(this.accueillantService.alreadyExists);
  }

  public receiveCity(cityValue: any): void {
    this.form.controls.codePostal.setValue(cityValue.zipCode);
    this.form.controls.ville.setValue(cityValue.name);
  }

  public validate(): void {
    this.form.removeControl('searchForm');

    this.accueillantService.add(
      {accueillant: this.form.getRawValue()}
    )
      .pipe(
        take(1)
      )
      .subscribe((response: HttpResponse<any>) => {
        if (response.status === 200) {
          this.router.navigate(['user', 'accueillant', 'list']);
        } else {
          this.snackBar.open(response.body.message, 'Fermer');
        }
      });
  }

}
