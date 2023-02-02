import { Component, ElementRef, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { take } from 'rxjs/operators';
import { BookingModel } from '../../../../models/booking-model';
import { SlotModalComponent } from '../../modals/slot-modal/slot-modal.component';

const DAY_MS = 60 * 60 * 24 * 1000;

@Component({
  selector: 'app-place-slot',
  templateUrl: './place-slot.component.html',
  styleUrls: ['./place-slot.component.scss']
})
export class PlaceSlotComponent implements OnInit {

  @Input() month: any;
  @Output() onUpdate: EventEmitter<any> = new EventEmitter<any>();
  dates: Array<Date>;
  days = ['Lu','Ma', 'Me', 'Je', 'Ve', 'Sa', 'Di'];
  date: Date;

  slots: BookingModel[] = [];

  constructor(
    private _dialog: MatDialog,
    private _elementRef: ElementRef
  ) {
    
  }

  ngOnInit(): void {
    this.date = new Date(new Date().getFullYear(), this.month.index, new Date().getDate());

    this.dates = this.getCalendarDays(this.date);
  }

  isSameMonth(date) {
    return date.getMonth() === this.date.getMonth();
  }

  isWeekend(date): boolean {
    return date.getDay() === 0 || date.getDay() === 6;
  }

  newSlot(date: Date): void {
    const booking: BookingModel = new BookingModel();
    booking.bookingDate = date;
    const dialogRef = this._dialog.open(
      SlotModalComponent,
      {
        width: '250px',
        data: {booking},
        disableClose: true
      }
    );
    dialogRef.afterClosed()
      .pipe(
        take(1)
      )
      .subscribe((result: BookingModel) => {
        console.log(`Got ${JSON.stringify(result)}`);
        this.slots.push(result);
      })
  }

  updateSlot(): void {}

  private getCalendarDays(date = new Date) {
    const calendarStartTime =  this.getCalendarStartDay(date).getTime();

    return this.range(0, 41)
      .map(num => new Date(calendarStartTime + DAY_MS * num));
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
