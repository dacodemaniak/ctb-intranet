import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OrientationRoutingModule } from './orientation-routing.module';
import { ListComponent } from './list/list.component';


@NgModule({
  declarations: [ListComponent],
  imports: [
    CommonModule,
    OrientationRoutingModule
  ]
})
export class OrientationModule { }
