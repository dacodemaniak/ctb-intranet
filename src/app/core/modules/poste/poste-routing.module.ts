import { PosteListComponent } from './poste-list/poste-list.component';
import { PosteResolver } from './resolvers/poste-resolver';
import { UpdatePosteComponent } from './update-poste/update-poste.component';
import { HasAccessGuard } from './../user/guards/has-access.guard';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ListComponent } from './list/list.component';
import { AddPosteComponent } from './add-poste/add-poste.component';
import { AssociationResolver } from './../../../shared/resolvers/association-resolver';
import { PosteViewComponent } from './poste-view/poste-view.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'list',
    pathMatch: 'full'
  },
  {
    path: 'list',
    component: PosteListComponent,
    canActivate: [HasAccessGuard]
  },
  {
    path: 'list/:id',
    component: ListComponent,
    resolve: {
      association: AssociationResolver
    },
    canActivate: [HasAccessGuard]
  },
  {
    path: 'view/:id',
    component: PosteViewComponent
  },
  {
    path: 'add/:id',
    component: AddPosteComponent,
    resolve: {
      association: AssociationResolver
    },
    canActivate: [ HasAccessGuard ]
  },
  {
    path: 'update/:id',
    component: UpdatePosteComponent,
    resolve: {
      poste: PosteResolver
    },
    canActivate: [ HasAccessGuard ]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PosteRoutingModule { }
