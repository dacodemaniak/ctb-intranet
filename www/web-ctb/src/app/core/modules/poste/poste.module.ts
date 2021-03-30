import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReactiveFormsModule } from '@angular/forms';


import { MaterialModule } from './../../../shared/ui/material/material.module';

import { PosteRoutingModule } from './poste-routing.module';
import { AddPosteComponent } from './add-poste/add-poste.component';

import { HelperModule } from './../../../shared/modules/helper/helper.module';
import { ListComponent } from './list/list.component';
import { AssociationPanelComponent } from './components/association-panel/association-panel.component';
import { UpdatePosteComponent } from './update-poste/update-poste.component';


@NgModule({
  declarations: [
    AddPosteComponent,
    ListComponent,
    AssociationPanelComponent,
    UpdatePosteComponent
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
