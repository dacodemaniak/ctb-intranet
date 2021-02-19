import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ParamRoutingModule } from './param-routing.module';
import { HomeParamComponent } from './pages/home-param/home-param.component';


@NgModule({
  declarations: [HomeParamComponent],
  imports: [
    CommonModule,
    ParamRoutingModule
  ]
})
export class ParamModule { }
