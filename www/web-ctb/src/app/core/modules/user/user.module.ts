import { HelperModule } from './../../../shared/modules/helper/helper.module';
import { RemoveDialogComponent } from './components/remove-dialog/remove-dialog.component';
import { RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReactiveFormsModule } from '@angular/forms';

import { UserRoutingModule } from './user-routing.module';
import { UserListComponent } from './pages/user-list/user-list.component';
import { UserAddComponent } from './pages/user-add/user-add.component';
import { UserUpdateComponent } from './pages/user-update/user-update.component';

import { MaterialModule } from './../../../shared/ui/material/material.module';
import { SigninComponent } from './pages/signin/signin.component';
import { AccueillantAddComponent } from './pages/accueillant-add/accueillant-add.component';
import { AccueillantListComponent } from './pages/accueillant-list/accueillant-list.component';
import { AccueillantUpdateComponent } from './pages/accueillant-update/accueillant-update.component';
import { AccueillantPanelComponent } from './components/accueillant-panel/accueillant-panel.component';
import { MomentModule } from 'ngx-moment';
import { AddAccountComponent } from './components/add-account/add-account.component';
import { UserPanelComponent } from './components/user-panel/user-panel.component';
import { UpdatePasswordComponent } from './components/update-password/update-password.component';

@NgModule({
  declarations: [
    UserListComponent,
    UserAddComponent,
    UserUpdateComponent,
    SigninComponent,
    AccueillantAddComponent,
    AccueillantListComponent,
    AccueillantUpdateComponent,
    AccueillantPanelComponent,
    RemoveDialogComponent,
    AddAccountComponent,
    UserPanelComponent,
    UpdatePasswordComponent
  ],
  imports: [
    CommonModule,
    UserRoutingModule,
    ReactiveFormsModule,
    MaterialModule,
    HttpClientModule,
    RouterModule,
    HelperModule,
    MomentModule,
  ]
})
export class UserModule { }
