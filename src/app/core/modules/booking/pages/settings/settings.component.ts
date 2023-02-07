import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, Validators } from '@angular/forms';
import * as moment from 'moment';
import { TimeSlot } from '../../models/time-slot';
import { BookingFormBuilder } from './../../forms/booking-form-builder';
import { BookingModel } from './../../models/booking-model';
import { BookingSettingDto } from './../../dto/booking-setting-dto';
import { BookingService } from './../../services/booking.service';
import { slots, monthes } from './../../_helpers/slots';
import { take } from 'rxjs/operators';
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
  public selectedMonth: string = '';
  public canSave: boolean = false;
  private _bookings: BookingModel[] = [];
  public bookingsSet: BookingModel[] = [];

  public isOnEditMode: boolean = false;
  public currentMonth: any;

  constructor(
    private _bookingService: BookingService
  ) {}

  ngOnInit(): void {
    this.form = new BookingFormBuilder().build();
  }

  toggleEditMode(month: any): void {
    console.log(`Edit mode for ${JSON.stringify(month)}`);
    this.currentMonth = month;
    this.selectedMonth = month.label;
    this._bookingService.getBookings(month.index)
      .subscribe((_bookings: BookingModel[]) => {
        this.bookingsSet = _bookings;
        this.isOnEditMode = true;
      })
  }

  placeSlots(event: BookingModel[]): void {
    this._bookings = event
      .filter((booking: BookingModel) => booking.timeSlots.length);

    if (this._bookings.length) {
      this.canSave = true;
    }
  }

  onSubmit(): void {
    this.isOnEditMode = false;
    const dto: BookingSettingDto = new BookingSettingDto();
    this._bookings.forEach((booking: BookingModel) => {
      dto.addBooking(booking);
    });
    
    this.canSave = false;
    this.selectedMonth = '';

    this._bookingService.setSettings(dto)
      .pipe(
        take(1)
      )
      .subscribe({
        next: (response: any) => {
          // Slots was saved, send toast...
        },
        error: (error: any) => {
          // Error was raised by server, send error toast
        }
      })
  }
}
