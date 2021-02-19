import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { MaterialModule } from './../../../shared/ui/material/material.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ParamRoutingModule } from './param-routing.module';
import { HomeParamComponent } from './pages/home-param/home-param.component';
import { ParamListComponent } from './pages/param-list/param-list.component';


@NgModule({
  declarations: [HomeParamComponent, ParamListComponent],
  imports: [
    CommonModule,
    RouterModule,
    ParamRoutingModule,
    HttpClientModule,
    MaterialModule,
  ]
})
export class ParamModule { }
