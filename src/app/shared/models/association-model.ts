import { TypePosteModel } from './type-poste-model';
import { KeywordModel } from './keyword-model';
import { Domain } from './../models/domain';
import { ContactModel } from './contact-model';
import { Model } from './model';
import { Field } from './../decorators/model-decorators';
import { ManyToOne } from './../decorators/many-to-one-decorator';
import { Cotisation } from './cotisation';
import { AdresseModel } from './adresse-model';

export class AssociationModel implements Model<AssociationModel> {

  private id?: number;

  @Field({
    placeholder: 'AssociationModel',
    validators: [
      'required'
    ]
  })
  private nom: string;

  @Field({
    placeholder: 'AssociationModel'
  })
  private sigle: string;

  @Field({
    placeholder: 'AssociationModel'
  })
  private nbSalarie = 0;

  @Field({
    placeholder: 'AssociationModel'
  })
  private nbBenevoles = 0;

  @Field({
    placeholder: 'AssociationModel'
  })
  private cotisationBenevoleDemandee = false;

  @Field({
    placeholder: 'AssociationModel',
    isDisabled: true
  })
  private montantCotisationBenevole = 0;

  @Field({
    placeholder: 'AssociationModel'
  })
  private cotisationCTB = false;

  @Field({
    placeholder: 'AssociationModel'
  })
  private objet: string;

  @Field({
    placeholder: 'AssociationModel'
  })
  private accepteStagiaire = false;

  @Field({
    placeholder: 'AssociationModel'
  })
  private participationForumAssociation = false;

  @Field({
    placeholder: 'AssociationModel'
  })
  private associationPartenaire = false;

  @Field({
    placeholder: 'AssociationModel'
  })
  private telephone;

  @Field({
    placeholder: 'AssociationModel',
    validators: [
      'email'
    ]
  })
  private email;

  @Field({
    placeholder: 'AssociationModel'
  })
  private web;

  @Field({
    placeholder: 'AssociationModel',
    validators: [
      'required'
    ]
  })
  private dateCreation: Date;

  @Field({
    placeholder: 'AssociationModel',
    validators: [
      'required'
    ]
  })
  private dateModification: Date;

  @Field({
    placeholder: 'AssociationModel',
    validators: [
      'required'
    ]
  })
  private dateAdhesion;

  @Field({
    placeholder: 'AssociationModel',
    validators: [
      'required'
    ]
  })
  private dateDeclaration;

  @Field({
    placeholder: 'AssociationModel'
  })
  private isActive = true;


  private dateArchivage: Date;

  /**
   * @todo Explore DI mechanism with TypeScript
   */
  @Field({
    placeholder: 'AssociationModel'
  })
  private mainContact: ContactModel;

  private adresses: AdresseModel[];
  private contacts: ContactModel[];

  /**
   * @todo DI for associationContact
   */
  @Field({
    placeholder: 'AssociationModel'
  })
  private associationContact: ContactModel;

  @Field({
    placeholder: 'AssociationModel',
    validators: [
      'required'
    ]
  })
  private domaine: Domain;

  private motsCles: KeywordModel[];

  private cotisations: Cotisation[];

  private typesPostes: TypePosteModel[];

  private posteIds: number[] = [];

  public constructor() {
    this.id = 0;
    this.dateCreation = new Date();
    this.dateModification = new Date();
    this.dateAdhesion = new Date();
    this.dateDeclaration = new Date();
    this.isActive = true;
    this.nom = '';
    this.sigle = '';
    this.domaine = new Domain();
    this.mainContact = new ContactModel();
    this.associationContact = new ContactModel();
    this.objet = '';
    this.telephone = '';
    this.email = '';
    this.web = '';
    this.motsCles = [];
    this.cotisations = [];
    this.adresses = [];
    this.contacts = [];
    this.typesPostes = [];
  }

  public getId(): number {
    return this.id;
  }

  public getNom(): string {
    return this.nom;
  }

  public getSigle(): string {
    return this.sigle;
  }

  public getTelephone(): string {
    return this.telephone;
  }

  public getEmail(): string {
    return this.email;
  }

  public getWeb(): string {
    return this.web;
  }
  public getDateCreation(): Date {
    return this.dateCreation;
  }

  public getDateModification(): Date {
    return this.dateModification;
  }

  public getDateAdhesion(): Date {
    return this.dateAdhesion;
  }

  public getDateDeclaration(): Date {
    return this.dateDeclaration;
  }

  public getDomaine(): Domain {
    return this.domaine;
  }

  public getMotsCles(): KeywordModel[] {
    return this.motsCles;
  }

  public getCotisations(): Cotisation[] {
    return this.cotisations;
  }

  public getMainContact(): ContactModel {
    return this.mainContact;
  }

  public getAssociationContact(): ContactModel {
    return this.associationContact;
  }

  public getAdresses(): AdresseModel[] {
    return this.adresses;
  }

  public getContacts(): ContactModel[] {
    return this.contacts;
  }

  public getTypesPoste(): TypePosteModel[] {
    return this.typesPostes;
  }

  public getPosteIds(): number[] {
    return this.posteIds;
  }

  public getIsActive(): boolean {
    return this.isActive;
  }

  public setDateArchivage(): AssociationModel {
    this.dateArchivage = new Date();
    return this;
  }

  public resetDateArchivage(): AssociationModel {
    this.dateArchivage = null;
    return this;
  }
  public toData(): any {
    const data: any = {};

    for (const property in this) {
      if (this.hasOwnProperty(property)) {
        data[property] = this[property];
      }
    }

    return data;
  }

  public getValue(propertyName: string): any {
    const me: AssociationModel = this;
    return me[propertyName];
  }

  public deserialize(data: any): AssociationModel {
    for (const property in data) {
      if (this.hasOwnProperty(property)) {
        if (property === 'domaine') {
          this.domaine = new Domain().deserialize(data[property]);
        } else if (property === 'motsCles') {
          const keywords: KeywordModel[] = data[property];
          keywords.forEach((keyword) => {
            this.motsCles.push(new KeywordModel().deserialize(keyword));
          });
        } else if (property === 'cotisations') {
          data.cotisations.forEach((cotisation: any) => {
            this.cotisations.push(new Cotisation().deserialize(cotisation));
          });
        } else if (property === 'adresses') {
          data.adresses.forEach((adresse: any) => {
            this.adresses.push(new AdresseModel().deserialize(adresse));
          });
        } else if (property === 'contacts') {
          // Deserialize contacts
          data.contacts.forEach((contact: any) => {
            this.contacts.push(new ContactModel().deserialize(contact));
          });
        } else if (property === 'dateModification') {
          this.dateModification = new Date();
        } else {
          this[property] = data[property];
        }
      } else {
        // Special handling for postes
        if (property === 'postes') {
          data.postes.forEach((poste) => {
            this.posteIds.push(poste.id);
            this.typesPostes.push(new TypePosteModel().deserialize(poste.type));
          });
        }
      }
    }
    return this;
  }
}
