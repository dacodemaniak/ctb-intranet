import { classToPlain, Expose, instanceToPlain, plainToInstance, Type } from "class-transformer";
import { BookingModel } from "../models/booking-model";

class TimeSlotDto {
    @Expose({
        name: '_from'
    })
    @Type(() => Date)
    from: Date;

    @Expose({
        name: '_to'
    })
    @Type(() => Date)
    to: Date;

}
class BookingDto {
    @Expose({
        name: '_bookingDate'
    })
    @Type(() => Date)
    bookingDate: Date;

    @Expose({
        name: '_timeSlot'
    })
    @Type(() => TimeSlotDto)
    timeSlots: TimeSlotDto[];
}
export class BookingSettingDto {
    private _bookings: any[] = [];

    get bookings(): any[] {
        return this._bookings;
    }

    addBooking(booking: BookingModel): void {
        const toPlain: any = instanceToPlain(booking);
        this._bookings.push(toPlain);
    }
}
