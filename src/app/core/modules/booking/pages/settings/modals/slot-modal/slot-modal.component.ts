import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import * as moment from 'moment';
import 'moment/locale/fr';
import { BookingModel } from '../../../../models/booking-model';
import { TimeSlot } from '../../../../models/time-slot';

@Component({
  selector: 'app-slot-modal',
  templateUrl: './slot-modal.component.html',
  styleUrls: ['./slot-modal.component.scss']
})
export class SlotModalComponent implements OnInit {

  public booking: BookingModel;
  public slotDate: moment.Moment;
  public timeSlot: TimeSlot = new TimeSlot();
  public times: moment.Moment[] = [];

  public isTimeSelected: boolean = false;

  constructor(
    private _dialogRef: MatDialogRef<SlotModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: {booking: BookingModel}
  ) { }

  ngOnInit(): void {
    this.booking = this.data.booking;
    this.slotDate = moment(this.booking.bookingDate);
    this._generateTimes();
  }

  onTimeSelect(event: string): void {
    const to: moment.Moment = moment(this.timeSlot.from).add(1, 'hour');
    this.timeSlot.to = to.toDate();
    this.booking.addTimeSlot(this.timeSlot);
    this.isTimeSelected = true;
  }

  onNoClick(): void {
    this._dialogRef.close({
      remove: this.timeSlot
    });
  }

  private _generateTimes(): void {
    const begin: moment.Moment = this.slotDate.clone().hour(9).minute(0);
    const end: moment.Moment = this.slotDate.clone().hour(17).minute(0);

    while(begin.isBefore(end)) {
      const time: moment.Moment = begin.clone();
      this.times.push(time);
      begin.add(30, 'm');
    }
  }
}
