import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { HomeCmsComponent } from './pages/home-cms/home-cms.component';
import { EventListComponent } from './pages/event-list/event-list.component';


const routes: Routes = [
  {
    path: '',
    component: HomeCmsComponent,
    pathMatch: 'full'
  },
  {
    path: 'events',
    component: EventListComponent,
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CmsRoutingModule { }
