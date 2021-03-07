import { SigninComponent } from './pages/signin/signin.component';
import { UserUpdateComponent } from './pages/user-update/user-update.component';
import { UserAddComponent } from './pages/user-add/user-add.component';
import { UserListComponent } from './pages/user-list/user-list.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { HasUserGuard } from './guards/has-user.guard';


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
    path: 'update',
    component: UserUpdateComponent,
    canActivate: [HasUserGuard]
  },
  {
    path: 'signin',
    component: SigninComponent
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
