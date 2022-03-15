import { PosteModel } from 'src/app/shared/models/poste-model';
import { Model } from './model';

export class OrientationModel implements Model<OrientationModel> {
  private id: number;
  private date: Date;
  private poste: PosteModel;

  public constructor(){
    this.date = null;
    this.poste = null;
  }

  public getId(): number {
    return this.id;
  }
  
  public getDate(): Date {
    return this.date;
  }

  public getPoste(): PosteModel {
    return this.poste;
  }

  public deserialize(orientationData: any): OrientationModel {
    for (const property in orientationData) {
      if (this.hasOwnProperty(property)) {
        if (property === 'poste') {
          this.poste = new PosteModel().deserialize(orientationData[property]);
        } else {
          this[property] = orientationData[property];
        }
      }
    }
    if (orientationData.hasOwnProperty('id')) {
      this.id = orientationData.id;
    }

    return this;
  }
}
