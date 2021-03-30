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
import { PosteListComponent } from './poste-list/poste-list.component';


@NgModule({
  declarations: [
    AddPosteComponent,
    ListComponent,
    AssociationPanelComponent,
    UpdatePosteComponent,
    PosteListComponent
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
