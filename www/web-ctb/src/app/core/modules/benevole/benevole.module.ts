import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BenevoleRoutingModule } from './benevole-routing.module';
import { AddBenevoleComponent } from './add-benevole/add-benevole.component';


@NgModule({
  declarations: [AddBenevoleComponent],
  imports: [
    CommonModule,
    BenevoleRoutingModule,
    ReactiveFormsModule,
    HttpClientModule
  ]
})
export class BenevoleModule { }
