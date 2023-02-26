import { Component, Inject, OnInit } from '@angular/core';
import { AbstractControl, FormGroup } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { BookingFormBuilder } from '../../../../forms/booking-form-builder';
import { BookingModel } from '../../../../models/booking-model';

@Component({
  selector: 'app-booking-form',
  templateUrl: './booking-form.component.html',
  styleUrls: ['./booking-form.component.scss']
})
export class BookingFormComponent implements OnInit {

  form: FormGroup = new BookingFormBuilder().build();
  
  constructor(
    private _dialogRef: MatDialogRef<BookingFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: {booking: BookingModel}
  ) { }

  ngOnInit(): void {
  }

  get c(): {[key: string]: AbstractControl} {
    return this.form.controls;
  }

  onNoClick(): void {
    this._dialogRef.close();
  }

  
  onSubmit(): void {
    this._dialogRef.close();
  }
}
