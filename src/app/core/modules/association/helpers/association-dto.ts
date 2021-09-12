import { AssociationDtoInterface } from './interface/association-dto-interface';
import { AssociationModel } from 'src/app/shared/models/association-model';
import { KeywordModel } from './../../../../shared/models/keyword-model';
import { AbstractControl, FormGroup } from '@angular/forms';
import { ContactModel } from 'src/app/shared/models/contact-model';
import { Cotisation } from './../../../../shared/models/cotisation';
import { AdresseModel } from './../../../../shared/models/adresse-model';

export class AssociationDto {

  private dto: AssociationDtoInterface;
  private id: number;

  public constructor() {
    this.dto = {
      association: null,
      contacts: null,
      adresses: null,
      keywords: [],
      cotisations: [],
    };
  }

  public get association(): any {
    return this.dto;
  }

  public setId(id: number): AssociationDto {
    this.id = id;
    return this;
  }

  public getId(): number {
    return this.id;
  }

  public addAssociation(form: FormGroup): AssociationDto {
    form.value.id = this.id;
    this.dto.association = new AssociationModel()
      .deserialize(form.value);

    if (!this.dto.association.getIsActive()) {
      this.dto.association.setDateArchivage();
    } else {
      this.dto.association.resetDateArchivage();
    }
    return this;
  }


  public addKeywords(keywords: KeywordModel[]): AssociationDto {
    this.dto.keywords = keywords;

    return this;
  }

  public addContacts(contacts: ContactModel[]): AssociationDto {
    this.dto.contacts = contacts;
    return this;
  }
  public addAdresses(adresses: AdresseModel[]): AssociationDto {
    this.dto.adresses = adresses;
    return this;
  }

  public addCotisations(form: FormGroup): AssociationDto {
    Object.keys(form.controls).forEach((key: string) => {
      if (key.startsWith('year')) {
        const keySplit: string[] = key.split('-');
        const yearIndex: number = keySplit.length === 3 ? 2 : 1;
        const idIndex = 1;

        const cotisation: Cotisation = new Cotisation()
          .setAnnee(+keySplit[yearIndex])
          .setMontant(+form.controls[key].value);
        if (keySplit.length === 3) {
          cotisation.setId(+keySplit[idIndex]);
        }
        this.dto.cotisations.push(cotisation);
      }
    });

    return this;
  }

  public addPreviousCotisations(cotisations: number[]): AssociationDto {
    let year: number = new Date().getFullYear() - 1;
    for (const montant of cotisations) {
      const cotisation: Cotisation = new Cotisation()
        .setAnnee(year)
        .setMontant(montant);
      year--;
      this.dto.cotisations.push(cotisation);
    }
    return this;
  }
}
