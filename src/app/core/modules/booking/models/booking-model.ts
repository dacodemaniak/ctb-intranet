import { TimeSlot } from "./time-slot";
import { Expose, Type } from 'class-transformer';

export class BookingModel {
    @Expose({
        name: 'id'
    })
    private _id?: number;

    @Expose({
        name: 'bookingDate'
    })
    @Type(() => Date)
    private _bookingDate: Date;

    @Expose({
        name: 'timeSlots'
    })
    @Type(() => TimeSlot)
    private _timeSlots: TimeSlot[] = [];

    get id() {
      return this._id
    }
    
    set id(val: number) {
      this._id = val
    }
    
    get bookingDate() {
      return this._bookingDate
    }
    
    set bookingDate(val: Date) {
      this._bookingDate = val
    }
    
    get timeSlots() {
      return this._timeSlots
    }
    
    set timeSlots(val: TimeSlot[]) {
      this._timeSlots = val
    }

}
