import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { HomeCmsComponent } from './pages/home-cms/home-cms.component';
import { EventListComponent } from './pages/event-list/event-list.component';
import { EventHandlerComponent } from './pages/event-handler/event-handler.component';
import { HomeContentComponent } from './pages/home-content/home-content.component';
import { HomeContentResolver } from './resolver/home-content-resolver';


const routes: Routes = [
  {
    path: '',
    component: HomeCmsComponent,
    pathMatch: 'full'
  },
  {
    path: 'home-content',
    component: HomeContentComponent,
    pathMatch: 'full',
    resolve: {
      content: HomeContentResolver
    }
  },
  {
    path: 'events',
    component: EventListComponent,
    pathMatch: 'full'
  },
  {
    path: 'add',
    component: EventHandlerComponent,
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CmsRoutingModule { }
