import { Model } from './model';
import { ParametreModel } from './parametre-model';

export class SituationSocialeModel extends ParametreModel implements Model<SituationSocialeModel> {

  deserialize(data: any): SituationSocialeModel {
    for (const property in data) {
      if (this.hasOwnProperty(property)) {
        this[property] = data[property];
      }
    }

    return this;
  }
}
