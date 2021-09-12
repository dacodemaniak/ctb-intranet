import { PosteModel } from './poste-model';
import { Model } from './model';
import { ParametreModel } from './parametre-model';

export class TypePublicModel extends ParametreModel implements Model<TypePublicModel> {

  private postes: PosteModel[];

  deserialize(data: any): TypePublicModel {
    Object.assign(this, data);

    return this;
  }

}
