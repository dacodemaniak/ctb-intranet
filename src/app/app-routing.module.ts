import { IsAdminGuard } from './core/modules/user/guards/is-admin.guard';
import { HasUserGuard } from './core/modules/user/guards/has-user.guard';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';


const routes: Routes = [
  {
    path: '',
    redirectTo: 'association',
    pathMatch: 'full'
  },
  {
    path: 'association',
    loadChildren: './core/modules/association/association.module#AssociationModule',
    canActivate: [HasUserGuard]
  },
  {
    path: 'poste',
    loadChildren: './core/modules/poste/poste.module#PosteModule',
    canActivate: [HasUserGuard]
  },
  {
    path: 'orientation',
    loadChildren: './core/modules/orientation/orientation.module#OrientationModule',
    canActivate: [HasUserGuard]
  },
  {
    path: 'benevole',
    loadChildren: './core/modules/benevole/benevole.module#BenevoleModule',
    canActivate: [HasUserGuard]
  },
  {
    path: 'param',
    loadChildren: './core/modules/param/param.module#ParamModule',
    canActivate: [HasUserGuard, IsAdminGuard]
  },
  {
    path: 'user',
    loadChildren: './core/modules/user/user.module#UserModule',
  },
  {
    path: 'booking',
    loadChildren: () => import('./core/modules/booking/booking.module')
      .then((m) => m.BookingModule),
    canActivate: [HasUserGuard, IsAdminGuard]
  },
  {
    path: 'cms',
    loadChildren: () => import('./core/modules/cms/cms.module')
      .then((module) => module.CmsModule),
    canActivate: [HasUserGuard, IsAdminGuard]
  },
  {
    path: '**',
    redirectTo: 'association'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
