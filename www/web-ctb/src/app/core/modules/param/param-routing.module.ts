import { ParamServiceResolver } from './resolvers/param-service.resolver';
import { ParamListComponent } from './pages/param-list/param-list.component';
import { HomeParamComponent } from './pages/home-param/home-param.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';


const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    component: HomeParamComponent
  },
  {
    path: 'list/:type',
    component: ParamListComponent,
    resolve: {
      paramStructure: ParamServiceResolver
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ParamRoutingModule { }
