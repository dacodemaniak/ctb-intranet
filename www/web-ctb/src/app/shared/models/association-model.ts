import { Model } from './model';
export class AssociationModel implements Model<AssociationModel> {
  private id: number;

  private nom: string;

  private sigle: string;

  private nbSalarie: number;

  private nbBenevoles: number;

  private cotisationBenevoleDemandee: boolean;

  private montantCotisationBenevole: number;

  private cotisationCTB: boolean;

  private objet: string;

  private accepteStagiaire: boolean;

  private participationForumAssociation: boolean;

  private assocationPartenaire: boolean;

  private dateCreation: Date;

  private isActive: boolean;

  private dateArchivage: Date;

  public getNom(): string {
    return this.nom;
  }

  public getSigle(): string {
    return this.sigle;
  }

  public getDateCreation(): Date {
    return this.dateCreation;
  }

  public deserialize(data: any): AssociationModel {
    const datas: any = data['hydra:member'];
    const me: AssociationModel = this;

    for (const property in me) {
      if (datas.hasOwnProperty(property) && datas[property] !== undefined) {
        me[property] = datas[property];
      }
    }

    return this;
  }
}
