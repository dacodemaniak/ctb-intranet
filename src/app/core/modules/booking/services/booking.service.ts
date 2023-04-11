import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of, Subscription } from 'rxjs';
import { map, take } from 'rxjs/operators';
import { BookingSettingDto } from '../dto/booking-setting-dto';
import { BookingModel } from '../models/booking-model';
import { BookingDeserializer } from './../_helpers/booking-deserializer';
import { environment } from './../../../../../environments/environment';
import { instanceToPlain } from 'class-transformer';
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

  public placeBooking(booking: BookingModel): Observable<any> {
    return this._httpClient.put<BookingModel>(
      `${environment.api}booking`,
      instanceToPlain(booking),
      {
        observe: 'response'
      }
    ).pipe(
      take(1)
    )
  }
}
