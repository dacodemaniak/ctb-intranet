import { AfterContentChecked, AfterViewChecked, AfterViewInit, Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { AdresseService } from './../../../../../shared/services/adresse.service';
import { AdresseModel } from './../../../../../shared/models/adresse-model';
import { MatSnackBar, MatSnackBarRef } from '@angular/material/snack-bar';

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

  @Output() public updatedAdresse: EventEmitter<AdresseModel> = new EventEmitter();

  constructor(
    private adresseService: AdresseService,
    private snackBar: MatSnackBar,
    private formBuilder: FormBuilder,
  ) { }

  public get c(): any {
    return this.form.controls;
  }

  ngOnInit(): void {
  }

  ngAfterContentChecked(): void {
    console.log(`After view init`);
  }
  public receiveCity(cityValue: any): void {
    this.adresseForm.controls.codePostal.setValue(cityValue.zipCode);
    this.adresseForm.controls.ville.setValue(cityValue.name);
  }

  public onSubmit(): void {
    if (this.adresseForm.valid) {
      this.adresseService.save(this.adresseForm.value)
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
