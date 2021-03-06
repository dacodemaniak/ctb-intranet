import { HasUserGuard } from './../user/guards/has-user.guard';
import { HasAccessGuard } from './../user/guards/has-access.guard';
import { AssociationUpdComponent } from './association-upd/association-upd.component';
import { AssociationResolver } from '../../../shared/resolvers/association-resolver';
import { AssociationContactResolver } from './resolvers/association-contact-resolver';
import { AssociationAddComponent } from './association-add/association-add.component';
import { AssociationListComponent } from './association-list/association-list.component';
import { AssociationContactListComponent } from './association-contact-list/association-contact-list.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';


const routes: Routes = [
  {
    path: '',
    redirectTo: 'list',
    pathMatch: 'full'
  },
  {
    path: 'list',
    component: AssociationListComponent,
    canActivate: [HasUserGuard]
  },
  {
    path: 'add',
    component: AssociationAddComponent,
    resolve: {
      association: AssociationResolver
    },
    canActivate: [HasAccessGuard]
  },
  {
    path: 'update/:id',
    component: AssociationUpdComponent,
    resolve: {
      association: AssociationResolver
    },
    canActivate: [HasAccessGuard]
  },
  {
    path: 'contact/:id',
    component: AssociationContactListComponent,
    resolve: {
      contacts: AssociationContactResolver
    },
    canActivate: [HasAccessGuard]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AssociationRoutingModule { }
