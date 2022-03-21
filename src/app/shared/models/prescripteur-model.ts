import { Model } from './model';
import { ParametreModel } from './parametre-model';

export class PrescripteurModel extends ParametreModel implements Model<PrescripteurModel> {

  deserialize(data: any): PrescripteurModel {
    Object.assign(this, data);

    return this;
  }
}
