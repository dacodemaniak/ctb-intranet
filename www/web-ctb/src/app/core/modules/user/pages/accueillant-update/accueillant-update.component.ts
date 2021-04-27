import { HttpResponse } from '@angular/common/http';
import { AccueillantService } from './../../services/accueillant.service';
import { AbstractControl, FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { AfterViewInit, Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToolbarTitleService } from './../../../../../shared/services/toolbar-title.service';
import { AccueillantModel } from './../../../../../shared/models/accueillant-model';
import { fields } from './../../../../../shared/decorators/model-decorators';
import { GreaterThan } from './../../validators/greater-than.validator';
import { take } from 'rxjs/operators';
import { MatSnackBar } from '@angular/material/snack-bar';
@Component({
  selector: 'app-accueillant-update',
  templateUrl: './accueillant-update.component.html',
  styleUrls: ['./accueillant-update.component.scss']
})
export class AccueillantUpdateComponent implements OnInit, AfterViewInit {

  public form: FormGroup;
  public fullLoaded = false;

  private model: AccueillantModel;

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private toolbarTitleService: ToolbarTitleService,
    private accueillantService: AccueillantService,
    private snackBar: MatSnackBar
  ) { }

  public get f(): any {
    return this.form.controls;
  }

  ngOnInit(): void {
  }

  ngAfterViewInit(): void {
    this.toolbarTitleService.setTitle('Mise à jour des données Accueillant');

    this.route.data
      .subscribe(
        (data: {accueillant: AccueillantModel}) => {
          this.model = data.accueillant;

          this.form = this.formBuilder.group({});

          fields.forEach((control: FormControl, name: string) => {
            if (name.startsWith('AccueillantModel')) {
              name = name.split('-')[1];
              // Sets the default value from the model
              control.setValue(this.model[name]);
              this.form.addControl(name, control);
            }
          });

          // Add the id
          const idControl: FormControl = new FormControl();
          idControl.setValue(this.model.getId());
          this.form.addControl('id', idControl);

          // Activate ZipCode and City
          this.f.codePostal.enable();
          this.f.ville.enable();

          // Sets greater than validator
          this.form.setValidators([
            GreaterThan(this.f.entree, this.f.sortie)
          ]);

          // Disabled code
          this.form.controls.code.disable();

          this.fullLoaded = true;
        }
      );
  }

  public validate(): void {
    this.accueillantService.update(
      this.model.deserialize(this.form.value)
    ).pipe(
      take(1)
    ).subscribe((response: HttpResponse<any>) => {
      if (response.status === 200) {
        this.router.navigate(['user', 'accueillant', 'list']);
      } else {
        this.snackBar.open(response.body.message, 'Fermer');
      }
    });
  }
}
