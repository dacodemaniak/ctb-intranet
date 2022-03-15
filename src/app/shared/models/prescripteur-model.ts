import { Model } from './model';
import { ParametreModel } from './parametre-model';

export class PrescripteurModel extends ParametreModel implements Model<PrescripteurModel> {

  deserialize(data: any): PrescripteurModel {
    for (const property in data) {
      if (this.hasOwnProperty(property)) {
        this[property] = data[property];
      }
    }

    return this;
  }
}
