import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from './ui/material/material.module';
import { BenevoleSearchComponent } from './components/benevole-search/benevole-search.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [BenevoleSearchComponent],
  imports: [
    CommonModule,
    MaterialModule,
    FormsModule,
  ],
  exports: [
    MaterialModule,
    ReactiveFormsModule,
    BenevoleSearchComponent
  ]
})
export class SharedModule { }
