
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReactiveFormsModule } from '@angular/forms';

import { UserRoutingModule } from './user-routing.module';
import { UserListComponent } from './pages/user-list/user-list.component';
import { UserAddComponent } from './pages/user-add/user-add.component';
import { UserUpdateComponent } from './pages/user-update/user-update.component';

import { MaterialModule } from './../../../shared/ui/material/material.module';

@NgModule({
  declarations: [UserListComponent, UserAddComponent, UserUpdateComponent],
  imports: [
    CommonModule,
    UserRoutingModule,
    ReactiveFormsModule,
    MaterialModule
  ]
})
export class UserModule { }
