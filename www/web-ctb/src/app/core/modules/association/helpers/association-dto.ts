import { AssociationDtoInterface } from './interface/association-dto-interface';
import { AssociationModel } from 'src/app/shared/models/association-model';
import { KeywordModel } from './../../../../shared/models/keyword-model';
import { AbstractControl, FormGroup } from '@angular/forms';
import { ContactModel } from 'src/app/shared/models/contact-model';
import { Cotisation } from 'src/app/shared/models/cotisation';

export class AssociationDto {

  private dto: AssociationDtoInterface;
  private id: number;

  public constructor() {
    this.dto = {
      association: null,
      mainContact: null,
      associationContact: null,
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

    return this;
  }

  public addMainContact(form: FormGroup): AssociationDto {
    this.dto.mainContact = this.getContact(form);

    return this;
  }

  public addAssociationContact(form: FormGroup): AssociationDto {
    this.dto.associationContact = this.getContact(form);

    return this;
  }

  public addKeywords(keywords: KeywordModel[]): AssociationDto {
    this.dto.keywords = keywords;

    return this;
  }

  public addCotisations(form: FormGroup): AssociationDto {
    Object.keys(form.controls).forEach((key: string) => {
      if (key.startsWith('year')) {
        const keySplit: string[] = key.split('-');
        const yearIndex: number = keySplit.length === 3 ? 2 : 1;
        const idIndex: number = 1;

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

  private getContact(form): ContactModel {
    // Form value destructuration
    const {
      nom, prenom, email, telephoneFixe, telephoneMobile, adresse1, adresse2, siteWeb
    } = form.value;
    const { zipCode, name } = form.get('searchForm').getRawValue();

    const contact: ContactModel = new ContactModel()
      .setNom(nom)
      .setPrenom(prenom)
      .setEmail(email)
      .setTelephoneFixe(telephoneFixe)
      .setTelephoneMobile(telephoneMobile)
      .setAdresse1(adresse1)
      .setAdresse2(adresse2)
      .setSiteWeb(siteWeb)
      .setCodePostal(zipCode)
      .setVille(name);

    return contact;
  }
}
