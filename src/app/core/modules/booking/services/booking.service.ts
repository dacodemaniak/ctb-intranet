import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, Subscription } from 'rxjs';
import { map, take } from 'rxjs/operators';
import { BookingSettingDto } from '../dto/booking-setting-dto';
import { BookingModel } from '../models/booking-model';
import { BookingDeserializer } from './../_helpers/booking-deserializer';
import { environment } from './../../../../../environments/environment';
@Injectable({
  providedIn: 'root'
})
export class BookingService {

  constructor(private _httpClient: HttpClient) {}

  setSettings(settings: BookingSettingDto): Observable<any> {
    console.log(`Send ${JSON.stringify(settings.bookings)} to backend`);
    return this._httpClient.post<any>(
      `${environment.api}booking`,
      settings.bookings
    )
  }

  getBookings(month: number): Observable<BookingModel[]> {
    console.log(`Get ${month} bookings from service`);
    return this._httpClient.get<any>(
      `${environment.api}booking/${month}`
    )
    .pipe(
      take(1),
      map((response: any) => {
        return response.payload.map((_booking: any) => {
          const _bookingData: any = {
            bookingDate: _booking.bookingDate.date,
            id: _booking.id,
            timeSlots: _booking.timeSlots
          }
          const booking: BookingModel = new BookingDeserializer().deserialize(_bookingData);
          console.log(`Got ${JSON.stringify(booking)} after deserialization`);
          return booking;
        })
      })
    )
  }

  removeSlot(_booking: BookingModel): void {
    let httpQuery: Observable<any>;
    if (_booking.id) {
      if (_booking.timeSlots.length) {
        httpQuery = this._httpClient.patch(
          `${environment.api}booking/slots`,
          _booking
        );
      } else {
        httpQuery = this._httpClient.delete(
          `${environment.api}booking/slots/${_booking.id}`,
        )
      }
      httpQuery.subscribe();
    }
  }
}
