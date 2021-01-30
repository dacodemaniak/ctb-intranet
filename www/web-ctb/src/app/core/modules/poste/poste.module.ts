import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PosteRoutingModule } from './poste-routing.module';
import { AddPosteComponent } from './add-poste/add-poste.component';


@NgModule({
  declarations: [AddPosteComponent],
  imports: [
    CommonModule,
    PosteRoutingModule
  ]
})
export class PosteModule { }
