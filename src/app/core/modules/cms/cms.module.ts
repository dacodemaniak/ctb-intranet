import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CmsRoutingModule } from './cms-routing.module';
import { HomeCmsComponent } from './pages/home-cms/home-cms.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { EventListComponent } from './pages/event-list/event-list.component';
import { EventPanelComponent } from './pages/event-list/component/event-panel/event-panel.component';


@NgModule({
  declarations: [HomeCmsComponent, EventListComponent, EventPanelComponent],
  imports: [
    CommonModule,
    CmsRoutingModule,
    SharedModule
  ]
})
export class CmsModule { }
