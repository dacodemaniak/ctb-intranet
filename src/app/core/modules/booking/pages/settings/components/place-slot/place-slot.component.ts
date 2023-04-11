import { Component, ElementRef, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { take } from 'rxjs/operators';
import { BookingModel } from '../../../../models/booking-model';
import { TimeSlot } from '../../../../models/time-slot';
import { BookingService } from '../../../../services/booking.service';
import { CopyModalComponent } from '../../modals/copy-modal/copy-modal.component';
import { SlotModalComponent } from '../../modals/slot-modal/slot-modal.component';
import { MonthCalendar } from './../../../../_helpers/calendar/month-calendar';

const DAY_MS = 60 * 60 * 24 * 1000;

@Component({
  selector: 'app-place-slot',
  templateUrl: './place-slot.component.html',
  styleUrls: ['./place-slot.component.scss']
})
export class PlaceSlotComponent implements OnInit {

  @Input() month: any;
  @Input() set bookingsSet(_bookingsSet: BookingModel[]) {
    this.monthCalendar.bookingsSet = _bookingsSet;
  };

  @Output() onUpdate: EventEmitter<BookingModel[]> = new EventEmitter<BookingModel[]>();
  dates: Array<BookingModel>;
  
  date: Date;

  slots: BookingModel[] = [];

  public monthCalendar: MonthCalendar = new MonthCalendar();

  constructor(
    private _dialog: MatDialog,
    private _elementRef: ElementRef,
    private _bookingService: BookingService
  ) {
    
  }

  ngOnInit(): void {
    this.date = new Date(new Date().getFullYear(), this.month.index, new Date().getDate());
    this.monthCalendar.date = new Date(new Date().getFullYear(), this.month.index, new Date().getDate());
    this.monthCalendar.run();
    this.dates = this.monthCalendar.bookings;
  }

  isSameMonth(date) {
    return date.getMonth() === this.date.getMonth();
  }

  isWeekend(date): boolean {
    return date.getDay() === 0 || date.getDay() === 6;
  }

  newSlot(booking: BookingModel): void {
    if (this.isSameMonth(booking.bookingDate) && !this.isWeekend(booking.bookingDate)) {
      const bookingClone: BookingModel = booking.clone();
      const dialogRef = this._dialog.open(
        SlotModalComponent,
        {
          width: '250px',
          data: {
            booking: bookingClone
          },
          disableClose: true
        }
      );
      dialogRef.afterClosed()
        .pipe(
          take(1)
        )
        .subscribe((result: any) => {
          if (result instanceof BookingModel) {
            this.dates.splice(
              this.dates.findIndex((theBooking: BookingModel) => theBooking.bookingDate === booking.bookingDate),
              1,
              result
            );
          } else {
            const bookingToRestore: BookingModel = this.dates.find((theBooking: BookingModel) => theBooking.bookingDate === booking.bookingDate);

            bookingToRestore.timeSlots.splice(
              bookingToRestore.timeSlots.findIndex((theTimeSlot: TimeSlot) => theTimeSlot.from === result.remove._from),
              1
            );            
          }
          // In all cases, output the bookings collection
          this.onUpdate.emit(this.dates);
        })
      }
  }

  removeSlotTime(booking: BookingModel, slot: TimeSlot): void {
    const slots: TimeSlot[] = booking.timeSlots;
    slots.splice(
      slots.indexOf(slot),
      1
    );

    this.onUpdate.emit(this.dates);
    // Send to service to remove persistence
    this._bookingService.removeSlot(booking);
  }

  updateSlot(): void {}

  copySlots(booking: BookingModel): void {
    const selectedBooking: BookingModel = booking;
    const dialogRef = this._dialog.open(
      CopyModalComponent,
      {
        data: {
          booking
        },
        disableClose: true,
        width: '250px'
      }
    );

    dialogRef.afterClosed()
      .pipe(
        take(1)
      )
      .subscribe((result: any) => {
        let bookings: BookingModel[];

        if (result) {
          if (result.copyMode.value === 0) {
            // Copy every day of current month
            bookings = this.dates.filter(
              (booking: BookingModel) => this.isSameMonth(booking.bookingDate) && !this.isWeekend(booking.bookingDate)
            );
          } else {
            // Copy every identical day
            bookings = this.dates.filter(
              (booking: BookingModel) => this.isSameMonth(booking.bookingDate) && !this.isWeekend(booking.bookingDate) && booking.bookingDate.getDay() === result.copyMode.value
            );
          }
          bookings.forEach((booking: BookingModel) => {
            const timeSlots: TimeSlot[] = selectedBooking.timeSlots.map((timeSlot: TimeSlot) => timeSlot.clone(false));
            booking.timeSlots = timeSlots;
            this.dates.splice(
              this.dates.findIndex((theBooking: BookingModel) => theBooking.bookingDate === booking.bookingDate),
              1,
              booking
            )
          });
          this.onUpdate.emit(this.dates);
        }
      });
  }

  private getCalendarDays(date = new Date) {
    const calendarStartTime =  this.getCalendarStartDay(date).getTime();
    
    return this.range(0, 41)
      .map((num) => {
        const theDate: Date = new Date(calendarStartTime + DAY_MS * num);
        let booking: BookingModel;
        const _booking: BookingModel | undefined = this.bookingsSet.find((_bookingSet: BookingModel) => {
          const found: boolean =  _bookingSet.bookingDate.getTime() === theDate.getTime();
          return found;
        });
        if (_booking) {
          booking = _booking.clone();
        } else {
          booking = new BookingModel();
          booking.bookingDate = new Date(Date.UTC(theDate.getFullYear(), theDate.getMonth(), theDate.getDate(), theDate.getHours(), theDate.getMinutes(), theDate.getSeconds()));
        }

        return booking;
      });
  }

  private getCalendarStartDay(date = new Date) {
    const [year, month] = [date.getFullYear(), date.getMonth()];
    const firstDayOfMonth = new Date(year, month, 1).getTime();

    return this.range(1,7)
      .map(num => new Date(firstDayOfMonth - DAY_MS * num))
      .find(dt => dt.getDay() === 1)
  }

  private range(start, end, length = end - start + 1) {
    return Array.from({ length}, (_, i) => start + i);
  }

}
