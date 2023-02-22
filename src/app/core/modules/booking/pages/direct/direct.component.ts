import { Component, OnInit } from '@angular/core';
import { take } from 'rxjs/operators';
import { BookingModel } from '../../models/booking-model';
import { BookingService } from '../../services/booking.service';
import { MonthCalendar } from '../../_helpers/calendar/month-calendar';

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
    private bookingService: BookingService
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

  public placeBooking(bookingSlot: BookingModel) {
    console.log('Place a Booking');
  }
}
