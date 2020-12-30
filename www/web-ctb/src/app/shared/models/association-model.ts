import { KeywordModel } from './keyword-model';
import { Domain } from 'src/app/shared/models/domain';
import { ContactModel } from './contact-model';
import { Model } from './model';
import { Field } from './../decorators/model-decorators';
import { ManyToOne } from './../decorators/many-to-one-decorator';
import { Cotisation } from './cotisation';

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

  private dateCreation: Date;

  private isActive = true;


  private dateArchivage: Date;

  /**
   * @todo Explore DI mechanism with TypeScript
   */
  @Field({
    placeholder: 'AssociationModel'
  })
  private mainContact: ContactModel;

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

  public constructor() {
    this.id = 0;
    this.dateCreation = new Date();
    this.isActive = true;
    this.nom = '';
    this.sigle = '';
    this.domaine = new Domain();
    this.mainContact = new ContactModel();
    this.associationContact = new ContactModel();
    this.objet = '';
    this.motsCles = [];
    this.cotisations = [];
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

  public getDateCreation(): Date {
    return this.dateCreation;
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

        } else {
          this[property] = data[property];
        }
      } else {
        if (property === 'contacts') {
          // Deserialize contacts
          const contacts: any[] = data.contacts;

          this.mainContact = new ContactModel().deserialize(contacts[0]);
          this.associationContact = new ContactModel().deserialize(contacts[1]);
        }
      }
    }
    return this;
  }
}
