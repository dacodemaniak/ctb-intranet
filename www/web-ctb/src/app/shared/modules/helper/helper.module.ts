import { ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from './../../ui/material/material.module';
import { CityComponent } from './components/city/city.component';

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SplitPipe } from './../../pipes/split.pipe';

@NgModule({
  declarations: [
    SplitPipe,
    CityComponent
  ],
  imports: [
    CommonModule,
    MaterialModule,
    ReactiveFormsModule
  ],
  exports: [
    SplitPipe,
    CityComponent
  ]
})
export class HelperModule { }
