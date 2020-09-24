import { AssociationModel } from 'src/app/shared/models/association-model';
import { KeywordModel } from './../../../../shared/models/keyword-model';
import { AbstractControl, FormGroup } from '@angular/forms';
import { ContactModel } from 'src/app/shared/models/contact-model';

export class AssociationDto {

  private dto: any;

  public constructor() {
    this.dto = {
      association: {},
      mainContact: {},
      associationContact: {},
      cotisations: [],
      keywords: []
    };
  }

  public get association(): any {
    return this.dto;
  }

  public addAssociation(form: FormGroup): AssociationDto {
    const association: any = new AssociationModel()
      .deserialize(form)
      .toData();
    this.dto.association = association;

    return this;
  }

  public addMainContact(form: FormGroup): AssociationDto {
    const contact: any = new ContactModel()
      .deserialize(form)
      .toData();
    this.dto.mainContact = contact;

    return this;
  }

  public addAssociationContact(form: FormGroup): AssociationDto {
    const contact: any = new ContactModel()
      .deserialize(form)
      .toData()
    this.dto.associationContact = contact;

    return this;
  }

  public addKeywords(keywords: KeywordModel[]): AssociationDto {
    this.dto.keywords = keywords;

    return this;
  }
}
