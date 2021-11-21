import { BenevoleModel } from './../../../../shared/models/benevole-model';
import * as moment from 'moment';
import { AssociationModel } from './../../../../shared/models/association-model';
import { Model } from './../../../../shared/models/model';

export class OrientationModel implements Model<OrientationModel> {
  /**
   * Id du poste
   */
  private id: number;

  /**
   * Description du poste
   */
  private description: string;

  /**
   * Association à l'initiative du poste
   */
  private association: AssociationModel;

  private orientations: InstructionInterface[] = [];

  public getDescription(): string {
    return this.description;
  }

  public getAssociation(): AssociationModel {
    return this.association;
  }

  public getOrientations(): InstructionInterface[] {
    return this.orientations;
  }

  public setOrientations(attributions: any[]): void {
    this.orientations = attributions;
  }
  
  public deserialize(datas: any): OrientationModel {
    this.id = datas.id;
    this.description = datas.description;
    this.association = new AssociationModel().deserialize(datas.association);

    datas.orientations.forEach((element: any) => {
      this.orientations.push({
        id: element.id,
        date: moment(element.date),
        reponseAssociation: element.reponseAssociation,
        motifRefusAssociation: element.motifRefusAssociation,
        reponseBenevole: element.reponseBenevole,
        motifRefusBenevole: element.motifRefusBenevole,
        benevole: new BenevoleModel().deserialize(element.benevole)
      });
    });

    return this;
  }
}


interface InstructionInterface {
  id: number;
  date: moment.Moment;
  reponseAssociation: boolean;
  motifRefusAssociation: string;
  reponseBenevole: boolean;
  motifRefusBenevole: string;
  benevole: BenevoleModel;
}
