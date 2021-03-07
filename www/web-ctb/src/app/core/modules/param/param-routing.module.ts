import { ParamServiceResolver } from './resolvers/param-service.resolver';
import { ParamListComponent } from './pages/param-list/param-list.component';
import { HomeParamComponent } from './pages/home-param/home-param.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { IsAdminGuard } from '../user/guards/is-admin.guard';


const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    component: HomeParamComponent,
    canActivate: [IsAdminGuard]
  },
  {
    path: 'list/:type',
    component: ParamListComponent,
    resolve: {
      paramStructure: ParamServiceResolver
    },
    canActivate: [IsAdminGuard]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ParamRoutingModule { }
