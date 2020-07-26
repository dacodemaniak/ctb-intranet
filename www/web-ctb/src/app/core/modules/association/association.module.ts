import { MaterialModule } from './../../../shared/ui/material/material.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AssociationRoutingModule } from './association-routing.module';
import { AssociationListComponent } from './association-list/association-list.component';
import { AssociationPanelComponent } from './components/association-panel/association-panel.component';
import { AssociationAddComponent } from './association-add/association-add.component';


@NgModule({
  declarations: [AssociationListComponent, AssociationPanelComponent, AssociationAddComponent],
  imports: [
    CommonModule,
    AssociationRoutingModule,
    MaterialModule
  ]
})
export class AssociationModule { }
