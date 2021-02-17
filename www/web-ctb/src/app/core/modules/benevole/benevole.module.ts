import { HelperModule } from './../../../shared/modules/helper/helper.module';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BenevoleRoutingModule } from './benevole-routing.module';
import { AddBenevoleComponent } from './add-benevole/add-benevole.component';
import { MaterialModule } from './../../../shared/ui/material/material.module';

@NgModule({
  declarations: [AddBenevoleComponent],
  imports: [
    CommonModule,
    MaterialModule,
    HelperModule,
    BenevoleRoutingModule,
    ReactiveFormsModule,
    HttpClientModule
  ]
})
export class BenevoleModule { }
