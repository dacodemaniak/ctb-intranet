import { ToolbarTitleService } from './../../../../../shared/services/toolbar-title.service';
import { AfterContentChecked, AfterViewChecked, AfterViewInit, Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { AdresseService } from './../../../../../shared/services/adresse.service';
import { AdresseModel } from './../../../../../shared/models/adresse-model';
import { MatSnackBar, MatSnackBarRef } from '@angular/material/snack-bar';
import { take } from 'rxjs/operators';

@Component({
  selector: 'app-adresse-update',
  templateUrl: './adresse-update.component.html',
  styleUrls: ['./adresse-update.component.scss']
})
export class AdresseUpdateComponent implements OnInit, AfterContentChecked {
  public form: FormGroup;

  @Input() public set adresseForm(form: FormGroup) {
    console.log(`Change form`);
    this.form = form;
  }
  @Input() public associationId: number;

  @Output() public updatedAdresse: EventEmitter<AdresseModel> = new EventEmitter();

  constructor(
    private adresseService: AdresseService,
    private snackBar: MatSnackBar,
    private formBuilder: FormBuilder,
    private toolbarTitleService: ToolbarTitleService
  ) { }

  public get c(): any {
    return this.form.controls;
  }

  ngOnInit(): void {
    this.toolbarTitleService.setTitle('Gérer les adresses');
  }

  ngAfterContentChecked(): void {  }

  public receiveCity(cityValue: any): void {
    this.form.controls.codePostal.setValue(cityValue.zipCode);
    this.form.controls.ville.setValue(cityValue.name);
  }

  public onSubmit(): void {
    if (this.form.valid) {
      const values: any = this.form.getRawValue();
      console.log(`Adress to update : ${JSON.stringify(values)}`);
      values.associationId = this.associationId;
      this.adresseService.save(values)
        .pipe(
          take(1)
        )
        .subscribe((response) => {
          this.updatedAdresse.emit(new AdresseModel().deserialize(response));
          const toast: MatSnackBarRef<any> = this.snackBar.open(
            `L'adresse' a bien été enregistré`,
            null,
            {
              horizontalPosition: 'center',
              verticalPosition: 'bottom',
              duration: 3000
            }
          );
        }, (error) => {

        });
    }
  }
}
