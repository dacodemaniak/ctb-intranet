import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReactiveFormsModule } from '@angular/forms';


import { MaterialModule } from './../../../shared/ui/material/material.module';

import { PosteRoutingModule } from './poste-routing.module';
import { AddPosteComponent } from './add-poste/add-poste.component';

import { HelperModule } from './../../../shared/modules/helper/helper.module';


@NgModule({
  declarations: [
    AddPosteComponent
  ],
  imports: [
    CommonModule,
    PosteRoutingModule,
    MaterialModule,
    ReactiveFormsModule,
    HelperModule
  ]
})
export class PosteModule { }
