import { HttpResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { take } from 'rxjs/operators';
import { BookingModel } from '../../models/booking-model';
import { TimeSlot } from '../../models/time-slot';
import { BookingService } from '../../services/booking.service';
import { BookingDeserializer } from '../../_helpers/booking-deserializer';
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

  public nextMonth(): void {
    this.date = this.monthCalendar.nextMonth();
    this._makeCalendar();
  }

  public previousMonth(): void {
    this.date = this.monthCalendar.previousMonth();
    this._makeCalendar();
  }

  ngOnInit(): void {
    this._makeCalendar();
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
        this.bookingService.placeBooking(result.booking)
          .subscribe({
            next: (response: HttpResponse<any>) => {
              console.log(`Got a response with a 200`)
              const _booking: BookingModel = new BookingDeserializer().deserialize(response.body.payload);
              this.bookings.splice(
                this.bookings.findIndex((obj: BookingModel) => obj.id === _booking.id),
                1,
                _booking
              );
            },
            error: (error: any) => {
              console.log(`Something went wrong while updating`)
            }
          })
      })
  }

  private _makeCalendar(): void {
    if (this.date === undefined) {
      this.date = new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());
    }
    
    this.monthCalendar.date = new Date(this.date.getFullYear(), this.date.getMonth(), this.date.getDate());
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
}
