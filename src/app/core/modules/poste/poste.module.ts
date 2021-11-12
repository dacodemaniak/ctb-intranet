import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';


import { MaterialModule } from './../../../shared/ui/material/material.module';

import { PosteRoutingModule } from './poste-routing.module';
import { AddPosteComponent } from './add-poste/add-poste.component';

import { HelperModule } from './../../../shared/modules/helper/helper.module';
import { ListComponent } from './list/list.component';
import { AssociationPanelComponent } from './components/association-panel/association-panel.component';
import { UpdatePosteComponent } from './update-poste/update-poste.component';
import { PosteListComponent } from './poste-list/poste-list.component';
import { RemoveDialogComponent } from './components/remove-dialog/remove-dialog.component';
import { PosteViewComponent } from './poste-view/poste-view.component';
import { PostePanelComponent } from './components/poste-panel/poste-panel.component';
import { PdfComponent } from './components/pdf/pdf.component';


@NgModule({
  declarations: [
    AddPosteComponent,
    ListComponent,
    AssociationPanelComponent,
    UpdatePosteComponent,
    PosteListComponent,
    RemoveDialogComponent,
    PosteViewComponent,
    PostePanelComponent,
    PdfComponent
  ],
  imports: [
    CommonModule,
    PosteRoutingModule,
    MaterialModule,
    FormsModule,
    ReactiveFormsModule,
    HelperModule
  ]
})
export class PosteModule { }
