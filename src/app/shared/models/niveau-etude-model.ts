import { Model } from './model';
import { ParametreModel } from './parametre-model';

export class NiveauEtudeModel extends ParametreModel implements Model<NiveauEtudeModel> {

  deserialize(data: any): NiveauEtudeModel {
    for (const property in data) {
      if (this.hasOwnProperty(property)) {
        this[property] = data[property];
      }
    }

    return this;
  }
}
