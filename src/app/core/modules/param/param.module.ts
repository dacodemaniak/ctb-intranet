import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { MaterialModule } from './../../../shared/ui/material/material.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ParamRoutingModule } from './param-routing.module';
import { HomeParamComponent } from './pages/home-param/home-param.component';
import { ParamListComponent } from './pages/param-list/param-list.component';
import { ParamFormComponent } from './param-form/param-form.component';
import { RemoveDialogComponent } from './components/remove-dialog/remove-dialog.component';


@NgModule({
  declarations: [HomeParamComponent, ParamListComponent, ParamFormComponent, RemoveDialogComponent],
  imports: [
    CommonModule,
    RouterModule,
    ParamRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
    MaterialModule,
  ]
})
export class ParamModule { }
