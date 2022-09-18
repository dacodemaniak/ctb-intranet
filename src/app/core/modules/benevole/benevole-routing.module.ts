import { OrientationsComponent } from './orientations/orientations.component';
import { BenevoleResolver } from './resolvers/benevole-resolver';
import { BenevoleListComponent } from './benevole-list/benevole-list.component';
import { AddBenevoleComponent } from './add-benevole/add-benevole.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { HasAccessGuard } from '../user/guards/has-access.guard';
import { UpdateBenevoleComponent } from './update-benevole/update-benevole.component';
import { StatsYearPickerComponent } from './stats-year-picker/stats-year-picker.component';
import { PonctualActionComponent } from './ponctual-action/ponctual-action.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'list',
    pathMatch: 'full'
  },
  {
    path: 'list',
    component: BenevoleListComponent,
    canActivate: [ HasAccessGuard ]
  },
  {
    path: 'add',
    component: AddBenevoleComponent,
    canActivate: [ HasAccessGuard ]
  },
  {
    path: 'update/:id',
    component: UpdateBenevoleComponent,
    resolve: {
      benevole: BenevoleResolver
    },
    canActivate: [ HasAccessGuard ]
  },
  {
    path: 'affectation/:id',
    component: OrientationsComponent,
    resolve: {
      benevole: BenevoleResolver
    },
    canActivate: [ HasAccessGuard ]
  },
  {
    path: 'stats-year-picker',
    component: StatsYearPickerComponent,
    canActivate: [HasAccessGuard]
  },
  {
    path: 'ponctual-action',
    component: PonctualActionComponent,
    canActivate: [HasAccessGuard]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BenevoleRoutingModule { }
