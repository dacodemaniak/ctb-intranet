import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BookingSettingDto } from '../dto/booking-setting-dto';
import { environment } from './../../../../../environments/environment';
@Injectable({
  providedIn: 'root'
})
export class BookingService {

  constructor(private _httpClient: HttpClient) {}

  setSettings(settings: BookingSettingDto): Observable<any> {
    return this._httpClient.post<any>(
      `${environment.api}`,
      settings.bookings
    )
  }
}
