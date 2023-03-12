import { BookingModel } from "../../models/booking-model";
import * as moment from 'moment';

export class MonthCalendar {
    private static readonly _DAY_MS = 60 * 60 * 24 * 1000;
    public readonly days: string[] = ['Lu','Ma', 'Me', 'Je', 'Ve', 'Sa', 'Di'];

    private _bookings: Array<BookingModel> = [];
    private _bookingsSet: Array<BookingModel> = [];
    private _date: Date = new Date();

    public constructor() {}

    public set date(date: Date) {
        this._date = date;
    }

    public set bookingsSet(_bookingsSet: Array<BookingModel>) {
        this._bookingsSet = _bookingsSet;
    }
    public get bookings(): Array<BookingModel> {
        return this._bookings;
    }

    public isSameMonth(date: Date): boolean {
        return date.getMonth() === this._date.getMonth();
    }

    public isWeekend(date: Date): boolean {
        return date.getDay() === 0 || date.getDay() === 6;
    }

    public isPasted(date: Date): boolean {
        const today: number = new Date().getTime();
        return today - date.getTime() < 0;
    }

    public nextMonth(): Date {
      const _currentDate: moment.Moment = moment(this._date);
      _currentDate.add(1, 'month');
      return _currentDate.toDate();
    }

    public previousMonth(): Date {
      const _currentDate: moment.Moment = moment(this._date);
      _currentDate.add(-1, 'month');
      return _currentDate.toDate();
    }

    public run(): void {
        this._bookings = this._getCalendarDays(this._date);
    }

    private _getCalendarDays(date = new Date) {
        const calendarStartTime =  this._getCalendarStartDay(date).getTime();
        
        return this._range(0, 41)
          .map((num) => {
            const theDate: Date = new Date(calendarStartTime + MonthCalendar._DAY_MS * num);
            let booking: BookingModel;
            const _booking: BookingModel | undefined = this._bookingsSet.find((_bookingSet: BookingModel) => {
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
    
      private _getCalendarStartDay(date = new Date) {
        const [year, month] = [date.getFullYear(), date.getMonth()];
        const firstDayOfMonth = new Date(year, month, 1).getTime();
    
        return this._range(1,7)
          .map(num => new Date(firstDayOfMonth - MonthCalendar._DAY_MS * num))
          .find(dt => dt.getDay() === 1)
      }
    
      private _range(start, end, length = end - start + 1) {
        return Array.from({ length}, (_, i) => start + i);
      }
}
