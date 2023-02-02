import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, Validators } from '@angular/forms';
import * as moment from 'moment';
import { TimeSlot } from '../../models/time-slot';
import { BookingFormBuilder } from './../../forms/booking-form-builder';
import { BookingModel } from './../../models/booking-model';
import { BookingSettingDto } from './../../dto/booking-setting-dto';
import { slots, monthes } from './../../_helpers/slots';
@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss']
})
export class SettingsComponent implements OnInit {

  public form: FormGroup;
  public slots: any[] = slots;
  
  public semester1: any[] = monthes.filter((month: any) => month.index <= 5);
  public semester2: any[] = monthes.filter((month: any) => month.index > 5);
  public currentYear: string = new Date().getFullYear().toString();

  public isOnEditMode: boolean = false;
  public currentMonth: any;

  constructor() {}

  ngOnInit(): void {
    this.form = new BookingFormBuilder().build();
  }

  toggleEditMode(month: any): void {
    this.isOnEditMode = true;
    this.currentMonth = month;
  }

  placeSlots(event: any): void {}
  
  onSubmit(): void {
    const availableSlots: any[] = this.slots.filter((slot: any) => slot.isAvailable);
    const bookingDto: BookingSettingDto = new BookingSettingDto();

    const fromDate: moment.Moment = moment(this.form.controls['from'].value);
    const toDate: moment.Moment = moment(this.form.controls['to'].value);

    

    const diff: number = toDate.diff(fromDate, 'd');

    
    for (let i: number = 0; i < diff; i++) {
      fromDate.add(i, 'd');
      // Check if saturday or sunday
      if (fromDate.day() !== 0 && fromDate.day() !== 6) {
        const booking: BookingModel = new BookingModel();
        booking.bookingDate = fromDate.toDate();
        const slots: TimeSlot[] = [];
        availableSlots.forEach((avalailableSlot: any) => {
          const timeSlot: TimeSlot = new TimeSlot();
          const begin: string = avalailableSlot.from.split(':');
          const end: string = avalailableSlot.to.split(':');
          fromDate.hour(+begin[0]).minute(+begin[1]);
          timeSlot.from = fromDate.toDate();
          fromDate.hour(+end[0]).minute(+end[1]);
          timeSlot.to = fromDate.toDate();
          slots.push(timeSlot);
        });
        booking.timeSlots = slots;
        bookingDto.addBooking(booking);
      }
    }
    console.log(`Bout to send ${JSON.stringify(bookingDto.bookings)}`);
  }
}
