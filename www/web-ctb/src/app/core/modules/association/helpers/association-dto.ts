import { KeywordModel } from './../../../../shared/models/keyword-model';
import { AbstractControl, FormGroup } from '@angular/forms';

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
    Object.keys(form.controls).forEach((key: string) => {

      const control: AbstractControl = form.controls[key];
      const attribute: string = key.split('-')[1];

      if (key.startsWith('AssociationModel')) {
        this.dto.association[attribute] = control.value;
      }

      if (key.startsWith('ContactModel')) {
        this.dto.mainContact[attribute] = control.value;
      }

      if (key.startsWith('AssociationContact')) {
        this.dto.associationContact[attribute] = control.value;
      }

      if (key.startsWith('year')) {
        const cotisation: any = {
          year: key,
          amount: control.value
        };
        this.dto.cotisations.push(cotisation);
      }
    });

    return this;
  }

  public addKeywords(keywords: KeywordModel[]): AssociationDto {
    this.dto.keywords = keywords;

    return this;
  }
}
