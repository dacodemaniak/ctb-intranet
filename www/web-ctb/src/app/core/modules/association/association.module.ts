import { ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from './../../../shared/ui/material/material.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AssociationRoutingModule } from './association-routing.module';
import { AssociationListComponent } from './association-list/association-list.component';
import { AssociationPanelComponent } from './components/association-panel/association-panel.component';
import { AssociationAddComponent } from './association-add/association-add.component';
import { RequiredFieldDirective } from 'src/app/shared/directives/required-field.directive';
import { CityComponent } from './components/city/city.component';


@NgModule({
  declarations: [
    AssociationListComponent,
    AssociationPanelComponent,
    AssociationAddComponent,
    RequiredFieldDirective,
    CityComponent
  ],
  imports: [
    CommonModule,
    AssociationRoutingModule,
    MaterialModule,
    ReactiveFormsModule
  ]
})
export class AssociationModule { }
