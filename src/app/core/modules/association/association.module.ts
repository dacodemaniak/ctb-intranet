import { SelectKeywordsComponent } from './components/select-keyword/select-keywords.component';
import { HelperModule } from './../../../shared/modules/helper/helper.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from './../../../shared/ui/material/material.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContenteditableModule } from '@ng-stack/contenteditable';
import { AssociationRoutingModule } from './association-routing.module';
import { AssociationListComponent } from './association-list/association-list.component';
import { AssociationPanelComponent } from './components/association-panel/association-panel.component';
import { AssociationAddComponent } from './association-add/association-add.component';
import { RequiredFieldDirective } from 'src/app/shared/directives/required-field.directive';
import { KeywordsComponent } from './components/keywords/keywords.component';
import { KeywordDirective } from './directives/keyword.directive';
import { ContactUpdateComponent } from './components/contact/contact-update.component';
import { ContactComponent } from './components/contact/contact.component';
import { AssociationUpdComponent } from './association-upd/association-upd.component';
import { AssociationContactListComponent } from './association-contact-list/association-contact-list.component';
import { AdresseComponent } from './components/adresse/adresse.component';
import { AdresseListComponent } from './components/adresse-list/adresse-list.component';
import { ContactListComponent } from './components/contact/contact-list/contact-list.component';
import { AdresseUpdateComponent } from './components/adresse-update/adresse-update.component';
import { AssociationAdresseListComponent } from './components/association-adresse-list/association-adresse-list.component';
import { CotisationRemoveDialogComponent } from './components/cotisation-remove-dialog/cotisation-remove-dialog.component';
import { RemoveDialogComponent } from './components/remove-dialog/remove-dialog.component';
import { PrevYearsCotisationComponent } from './components/prev-years-cotisation/prev-years-cotisation.component';
import { AssociationViewComponent } from './association-view/association-view.component';
import { PdfComponent } from './components/pdf/pdf.component';


@NgModule({
  declarations: [
    AssociationListComponent,
    AssociationPanelComponent,
    AssociationAddComponent,
    RequiredFieldDirective,
    KeywordsComponent,
    SelectKeywordsComponent,
    KeywordDirective,
    ContactComponent,
    ContactUpdateComponent,
    AssociationUpdComponent,
    AssociationContactListComponent,
    AdresseComponent,
    AdresseListComponent,
    ContactListComponent,
    AdresseUpdateComponent,
    AssociationAdresseListComponent,
    CotisationRemoveDialogComponent,
    RemoveDialogComponent,
    PrevYearsCotisationComponent,
    AssociationViewComponent,
    PdfComponent
  ],
  imports: [
    CommonModule,
    AssociationRoutingModule,
    MaterialModule,
    FormsModule,
    ReactiveFormsModule,
    ContenteditableModule,
    HelperModule
  ]
})
export class AssociationModule { }
