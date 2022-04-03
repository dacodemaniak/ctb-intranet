import { ReactiveFormsModule } from '@angular/forms';
import { MomentModule } from 'ngx-moment';
import { MaterialModule } from './../../../shared/ui/material/material.module';
import { SharedModule } from './../../../shared/shared.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OrientationRoutingModule } from './orientation-routing.module';
import { ListComponent } from './list/list.component';
import { OrientationTileComponent } from './components/orientation-tile/orientation-tile.component';
import { MotivationRefusComponent } from './components/motivation-refus/motivation-refus.component';
import { OrientationPanelComponent } from './components/orientation-panel/orientation-panel.component';


@NgModule({
  declarations: [ListComponent, OrientationTileComponent, MotivationRefusComponent, OrientationPanelComponent],
  imports: [
    CommonModule,
    OrientationRoutingModule,
    SharedModule,
    MomentModule,
    ReactiveFormsModule,
  ]
})
export class OrientationModule { }
