import { PosteModel } from './poste-model';
import { Model } from './model';
import { ParametreModel } from './parametre-model';

export class ModeBenevolatModel extends ParametreModel implements Model<ModeBenevolatModel> {

  private postes: PosteModel[];

  deserialize(data: any): ModeBenevolatModel {
    for (const property in data) {
      if (this.hasOwnProperty(property)) {
        this[property] = data[property];
      }
    }

    return this;
  }

}
