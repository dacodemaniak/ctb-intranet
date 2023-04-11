import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BookingRoutingModule } from './booking-routing.module';
import { HomeComponent } from './pages/home/home.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { SettingsComponent } from './pages/settings/settings.component';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { MAT_MOMENT_DATE_FORMATS, MomentDateAdapter } from '@angular/material-moment-adapter';
import { PlaceSlotComponent } from './pages/settings/components/place-slot/place-slot.component';
import { SlotModalComponent } from './pages/settings/modals/slot-modal/slot-modal.component';
import { MomentModule } from 'ngx-moment';
import { CopyModalComponent } from './pages/settings/modals/copy-modal/copy-modal.component';
import { DirectComponent } from './pages/direct/direct.component';
import { BookingFormComponent } from './pages/direct/components/booking-form/booking-form.component';


@NgModule({
  declarations: [HomeComponent, SettingsComponent, PlaceSlotComponent, SlotModalComponent, CopyModalComponent, DirectComponent, BookingFormComponent],
  imports: [
    CommonModule,
    SharedModule,
    MomentModule.forRoot(),
    BookingRoutingModule
  ],
  providers: [
    {
      provide: DateAdapter, useClass: MomentDateAdapter, deps: [MAT_DATE_LOCALE]
    },
    {
      provide: MAT_DATE_FORMATS, useValue: MAT_MOMENT_DATE_FORMATS
    }
  ]
})
export class BookingModule { }
