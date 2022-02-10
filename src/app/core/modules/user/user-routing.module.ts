import { UpdatePasswordComponent } from './components/update-password/update-password.component';
import { AddAccountComponent } from './components/add-account/add-account.component';
import { AccueillantListComponent } from './pages/accueillant-list/accueillant-list.component';
import { SigninComponent } from './pages/signin/signin.component';
import { UserUpdateComponent } from './pages/user-update/user-update.component';
import { UserAddComponent } from './pages/user-add/user-add.component';
import { UserListComponent } from './pages/user-list/user-list.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { HasUserGuard } from './guards/has-user.guard';
import { HasToSigninGuard } from './guards/has-to-signin.guard';
import { AccueillantAddComponent } from './pages/accueillant-add/accueillant-add.component';
import { AccueillantUpdateComponent } from './pages/accueillant-update/accueillant-update.component';
import { AccueillantResolver } from './resolvers/accueillant-resolver';
import { UserResolver } from './resolvers/user-resolver';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'list',
    pathMatch: 'full'
  },
  {
    path: 'list',
    component: UserListComponent,
    canActivate: [HasUserGuard]
  },
  {
    path: 'add',
    component: UserAddComponent,
    canActivate: [HasUserGuard]
  },
  {
    path: 'add-account',
    component: AddAccountComponent,
    canActivate: [HasUserGuard]
  },
  {
    path: 'update/:id',
    component: UserUpdateComponent,
    resolve: {
      user: UserResolver
    },
    canActivate: [HasUserGuard]
  },
  {
    path: 'signin',
    component: SigninComponent,
    canActivate: [
      HasToSigninGuard
    ]
  },
  {
    path: 'password/:id',
    component: UpdatePasswordComponent,
    resolve: {
      user: UserResolver
    },
  },
  {
    path: 'accueillant/list',
    component: AccueillantListComponent,
    canActivate: [HasUserGuard]
  },
  {
    path: 'accueillant/add',
    component: AccueillantAddComponent,
    canActivate: [HasUserGuard]
  },
  {
    path: 'accueillant/update/:id',
    component: AccueillantUpdateComponent,
    resolve: {
      accueillant: AccueillantResolver
    },
    canActivate: [HasUserGuard]
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UserRoutingModule { }
