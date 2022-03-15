import { Model } from './model';
import { ParametreModel } from './parametre-model';

export class CategorieProfessionnelleModel extends ParametreModel implements Model<CategorieProfessionnelleModel> {

  deserialize(data: any): CategorieProfessionnelleModel {
    for (const property in data) {
      if (this.hasOwnProperty(property)) {
        this[property] = data[property];
      }
    }

    return this;
  }
}
