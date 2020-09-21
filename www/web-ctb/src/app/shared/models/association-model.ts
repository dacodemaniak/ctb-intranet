import { ContactModel } from './contact-model';
import { Model } from './model';
import { Field } from './../decorators/model-decorators';
import { ManyToOne } from './../decorators/many-to-one-decorator';

export class AssociationModel implements Model<AssociationModel> {
  private id?: number;

  @Field({
    validators: [
      'required'
    ]
  })
  private nom: string;

  @Field()
  private sigle: string;

  @Field()
  private nbSalarie = 0;

  @Field()
  private nbBenevoles = 0;

  @Field()
  private cotisationBenevoleDemandee = false;

  @Field({
    isDisabled: true
  })
  private montantCotisationBenevole = 0;

  @Field()
  private cotisationCTB = false;

  @Field()
  private objet: string;

  @Field()
  private accepteStagiaire = false;

  @Field()
  private participationForumAssociation = false;

  @Field()
  private assocationPartenaire = false;

  @Field()
  private dateCreation: Date;

  @Field()
  private isActive = true;

  @Field()
  private dateArchivage: Date;

  /**
   * @todo Explore DI mechanism with TypeScript
   */
  @ManyToOne({
    supportField: 'mainContact',
    model: ContactModel
  })
  private mainContact: ContactModel;

  /**
   * @todo DI for associationContact
   */
  @ManyToOne({
    supportField: 'associationContact',
    model: ContactModel
  })
  private associationContact: ContactModel;

  @Field({
    validators: [
      'required'
    ]
  })
  private domaine: number;

  public constructor() {
    this.dateCreation = new Date();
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

  public getValue(propertyName: string): any {
    const me: AssociationModel = this;
    return me[propertyName];
  }

  public deserialize(data: any): AssociationModel {
    const datas: any = data;
    const me: AssociationModel = this;

    for (const property in me) {
      if (datas.hasOwnProperty(property) && datas[property] !== undefined) {
        me[property] = datas[property];
      }
    }

    return this;
  }
}
