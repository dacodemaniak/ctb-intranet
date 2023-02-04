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
      console.log(`Got a new TimeSlot object : ${JSON.stringify(val)}`)
      this._timeSlots = val
    }

    clone(): BookingModel {
      const clone: BookingModel = new BookingModel();
      clone._bookingDate = this._bookingDate;
      clone._id = this._id;
      clone._timeSlots = this._timeSlots
        .map((timeSlot: TimeSlot) => timeSlot.clone());
      
      return clone;
    }
    addTimeSlot(timeSlot: TimeSlot): void {
      this._timeSlots.push(timeSlot);
    }

}
