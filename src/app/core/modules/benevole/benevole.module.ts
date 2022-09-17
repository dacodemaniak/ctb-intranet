import { HelperModule } from './../../../shared/modules/helper/helper.module';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BenevoleRoutingModule } from './benevole-routing.module';
import { AddBenevoleComponent } from './add-benevole/add-benevole.component';
import { MaterialModule } from './../../../shared/ui/material/material.module';

import { GaugeModule } from 'angular-gauge';
import { PosteGaugeComponent } from './components/poste-gauge/poste-gauge.component';
import { BenevoleListComponent } from './benevole-list/benevole-list.component';

import { MomentModule } from 'ngx-moment';
import { BenevolePanelComponent } from './components/benevole-panel/benevole-panel.component';
import { UpdateBenevoleComponent } from './update-benevole/update-benevole.component';
import { RemoveDialogComponent } from './components/remove-dialog/remove-dialog.component';
import { OrientationsComponent } from './orientations/orientations.component';
import { StatsYearPickerComponent } from './stats-year-picker/stats-year-picker.component';
import { PonctualActionComponent } from './ponctual-action/ponctual-action.component';
@NgModule({
  declarations: [AddBenevoleComponent, PosteGaugeComponent, BenevoleListComponent, BenevolePanelComponent, UpdateBenevoleComponent, RemoveDialogComponent, OrientationsComponent, StatsYearPickerComponent, PonctualActionComponent],
  imports: [
    CommonModule,
    MaterialModule,
    HelperModule,
    BenevoleRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    HttpClientModule,
    GaugeModule.forRoot(),
    MomentModule,
  ]
})
export class BenevoleModule { }
