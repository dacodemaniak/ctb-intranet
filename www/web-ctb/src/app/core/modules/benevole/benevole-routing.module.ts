import { AddBenevoleComponent } from './add-benevole/add-benevole.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { HasAccessGuard } from '../user/guards/has-access.guard';


const routes: Routes = [
  {
    path: '',
    redirectTo: 'add',
    pathMatch: 'full'
  },
  {
    path: 'add',
    component: AddBenevoleComponent,
    canActivate: [ HasAccessGuard ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BenevoleRoutingModule { }
