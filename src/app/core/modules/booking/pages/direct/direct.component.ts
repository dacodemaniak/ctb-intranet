import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { take } from 'rxjs/operators';
import { BookingModel } from '../../models/booking-model';
import { TimeSlot } from '../../models/time-slot';
import { BookingService } from '../../services/booking.service';
import { MonthCalendar } from '../../_helpers/calendar/month-calendar';
import { BookingFormComponent } from './components/booking-form/booking-form.component';

@Component({
  selector: 'app-direct',
  templateUrl: './direct.component.html',
  styleUrls: ['./direct.component.scss']
})
export class DirectComponent implements OnInit {

  public monthCalendar: MonthCalendar = new MonthCalendar();
  bookings: Array<BookingModel>;
  
  date: Date;
  
  constructor(
    private bookingService: BookingService,
    private _dialog: MatDialog,
  ) { }

  ngOnInit(): void {
    this.date = new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());
    this.monthCalendar.date = new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());
    this.bookingService.getBookings(this.date.getMonth())
      .pipe(
        take(1)
      )
      .subscribe((bookings: BookingModel[]) => {
        this.monthCalendar.bookingsSet = bookings;
        this.monthCalendar.run();
        this.bookings = this.monthCalendar.bookings;
      });
  }

  public placeBooking(bookingSlot: BookingModel, timeSlot: TimeSlot) {
    const bookingClone: BookingModel = bookingSlot.clone();
    const timeSlotClone: TimeSlot = timeSlot.clone();
    const dialogRef = this._dialog.open(
      BookingFormComponent,
      {
        width: '250px',
        data: {
          booking: bookingClone,
          timeSlot: timeSlotClone
        },
        disableClose: true
      }
    );

    dialogRef.afterClosed()
      .pipe(
        take(1)
      )
      .subscribe((result: any) => {
        console.log(`After closed : ${JSON.stringify(result)}`);
      })
  }
}
