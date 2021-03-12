import { ContactModel } from '../../../../../shared/models/contact-model';
import { FormControl, FormGroup, FormBuilder, Validators, AbstractControl } from '@angular/forms';
import { fields } from '../../../../../shared/decorators/model-decorators';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ContactService } from './../../../../../shared/services/contact.service';

import {
  MatSnackBar,
  MatSnackBarHorizontalPosition,
  MatSnackBarRef,
  MatSnackBarVerticalPosition
} from '@angular/material/snack-bar';

@Component({
  selector: 'app-upd-contact',
  templateUrl: './contact-update.component.html',
  styleUrls: ['./contact-update.component.scss']
})
export class ContactUpdateComponent implements OnInit {
  public form: FormGroup;

  @Input() public set contactForm(form: FormGroup) {
    this.form = form;
  }

  @Output() public updatedContact: EventEmitter<ContactModel> = new EventEmitter();
  @Input() public associationId: number;

  constructor(
    private contactService: ContactService,
    private snackBar: MatSnackBar
  ) { }

  // Abstract controls getters
  public get nom(): AbstractControl {
    return this.form.controls.nom;
  }

  public get c(): any {
    return this.form.controls;
  }

  ngOnInit(): void {}

  public onSubmit(): void {
    if (this.form.valid) {
      const values: any = this.form.getRawValue();
      if (this.c.id.value === '') {
        values.associationId = this.associationId;
      }
      this.contactService.save(values)
        .subscribe((response) => {
          this.updatedContact.emit(new ContactModel().deserialize(response));
          const toast: MatSnackBarRef<any> = this.snackBar.open(
            `Le contact a bien été enregistré`,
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
