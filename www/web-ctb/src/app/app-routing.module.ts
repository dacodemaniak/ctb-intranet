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
    loadChildren: './core/modules/association/association.module#AssociationModule'
  },
  {
    path: 'poste',
    loadChildren: './core/modules/poste/poste.module#PosteModule'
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
