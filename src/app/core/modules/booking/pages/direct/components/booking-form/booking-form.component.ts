import { Component, Inject, OnInit } from '@angular/core';
import { AbstractControl, FormGroup } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { instanceToPlain, plainToInstance } from 'class-transformer';
import { BookingFormBuilder } from '../../../../forms/booking-form-builder';
import { BookedPerson } from '../../../../models/booked-person';
import { BookingModel } from '../../../../models/booking-model';
import { TimeSlot } from '../../../../models/time-slot';

@Component({
  selector: 'app-booking-form',
  templateUrl: './booking-form.component.html',
  styleUrls: ['./booking-form.component.scss']
})
export class BookingFormComponent implements OnInit {

  form: FormGroup = new BookingFormBuilder().build();
  
  constructor(
    private _dialogRef: MatDialogRef<BookingFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: {booking: BookingModel, timeSlot: TimeSlot}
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
    this.data.timeSlot.who = plainToInstance(BookedPerson, this.form.value);
    this.data.booking.timeSlots
      .splice(
        this.data.booking.timeSlots.findIndex((ts: TimeSlot) => ts.from === this.data.timeSlot.from),
        1,
        this.data.timeSlot
      )
    this._dialogRef.close({
      booking: this.data.booking
    });
  }
}
