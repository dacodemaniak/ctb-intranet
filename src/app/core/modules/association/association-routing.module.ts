import { HasUserGuard } from './../user/guards/has-user.guard';
import { HasAccessGuard } from './../user/guards/has-access.guard';
import { AssociationUpdComponent } from './association-upd/association-upd.component';
import { AssociationResolver } from '../../../shared/resolvers/association-resolver';
import { AssociationContactResolver } from './resolvers/association-contact-resolver';
import { AssociationAdresseResolver } from './resolvers/association-adresse-resolver';
import { AssociationAddComponent } from './association-add/association-add.component';
import { AssociationListComponent } from './association-list/association-list.component';
import { AssociationContactListComponent } from './association-contact-list/association-contact-list.component';
import { AssociationAdresseListComponent } from './components/association-adresse-list/association-adresse-list.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AssociationViewComponent } from './association-view/association-view.component';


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
    path: 'view/:id',
    component: AssociationViewComponent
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
    canActivate: [HasUserGuard]
  },
  {
    path: 'contact/:id',
    component: AssociationContactListComponent,
    resolve: {
      contacts: AssociationContactResolver
    },
    canActivate: [HasUserGuard]
  },
  {
    path: 'adresse/:id',
    component: AssociationAdresseListComponent,
    resolve: {
      adresses: AssociationAdresseResolver
    },
    canActivate: [HasUserGuard]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AssociationRoutingModule { }
