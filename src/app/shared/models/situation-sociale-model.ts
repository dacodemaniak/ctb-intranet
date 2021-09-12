import { Model } from './model';
import { ParametreModel } from './parametre-model';

export class SituationSocialeModel extends ParametreModel implements Model<SituationSocialeModel> {

  deserialize(data: any): SituationSocialeModel {
    Object.assign(this, data);

    return this;
  }
}
