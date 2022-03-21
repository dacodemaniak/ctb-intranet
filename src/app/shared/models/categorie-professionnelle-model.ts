import { Model } from './model';
import { ParametreModel } from './parametre-model';

export class CategorieProfessionnelleModel extends ParametreModel implements Model<CategorieProfessionnelleModel> {

  deserialize(data: any): CategorieProfessionnelleModel {
    Object.assign(this, data);

    return this;
  }
}
