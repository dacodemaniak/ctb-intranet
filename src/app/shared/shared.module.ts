import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from './ui/material/material.module';
import { BenevoleSearchComponent } from './components/benevole-search/benevole-search.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { DropImageDirective } from './directives/drop-image.directive';


@NgModule({
  declarations: [BenevoleSearchComponent, DropImageDirective],
  imports: [
    CommonModule,
    MaterialModule,
    FormsModule,
  ],
  exports: [
    MaterialModule,
    ReactiveFormsModule,
    FormsModule,
    HttpClientModule,
    BenevoleSearchComponent,
    DropImageDirective
  ]
})
export class SharedModule { }
