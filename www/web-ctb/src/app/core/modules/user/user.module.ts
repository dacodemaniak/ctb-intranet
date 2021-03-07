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

@NgModule({
  declarations: [UserListComponent, UserAddComponent, UserUpdateComponent, SigninComponent],
  imports: [
    CommonModule,
    UserRoutingModule,
    ReactiveFormsModule,
    MaterialModule,
    HttpClientModule,
    RouterModule
  ]
})
export class UserModule { }
