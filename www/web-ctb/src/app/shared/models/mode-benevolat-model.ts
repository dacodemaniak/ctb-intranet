import { PosteModel } from './poste-model';
import { Model } from './model';
import { ParametreModel } from './parametre-model';

export class ModeBenevolatModel extends ParametreModel implements Model<ModeBenevolatModel> {

  private postes: PosteModel[];

  deserialize(data: any): ModeBenevolatModel {
    Object.assign(this, data);

    return this;
  }

}
