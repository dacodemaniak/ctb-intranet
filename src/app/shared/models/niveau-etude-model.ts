import { Model } from './model';
import { ParametreModel } from './parametre-model';

export class NiveauEtudeModel extends ParametreModel implements Model<NiveauEtudeModel> {

  deserialize(data: any): NiveauEtudeModel {
    Object.assign(this, data);

    return this;
  }
}
