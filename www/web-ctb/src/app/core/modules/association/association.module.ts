import { MaterialModule } from './../../../shared/ui/material/material.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AssociationRoutingModule } from './association-routing.module';
import { AssociationListComponent } from './association-list/association-list.component';


@NgModule({
  declarations: [AssociationListComponent],
  imports: [
    CommonModule,
    AssociationRoutingModule,
    MaterialModule
  ]
})
export class AssociationModule { }
