import { Domain } from 'src/app/shared/models/domain';
import { ContactModel } from './contact-model';
import { Model } from './model';
import { Field } from './../decorators/model-decorators';
import { ManyToOne } from './../decorators/many-to-one-decorator';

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
  private mainContact: ContactModel;

  /**
   * @todo DI for associationContact
   */
  private associationContact: ContactModel;

  @Field({
    placeholder: 'AssociationModel',
    validators: [
      'required'
    ]
  })
  private domaine: Domain;

  public constructor() {
    this.dateCreation = new Date();
    this.isActive = true;
    this.nom = '';
    this.sigle = '';
    this.domaine = null;
    this.objet = '';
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
        } else {
          this[property] = data[property];
        }
      }
    }
    return this;
  }
}
