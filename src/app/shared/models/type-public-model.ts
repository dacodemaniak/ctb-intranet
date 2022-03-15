import { PosteModel } from './poste-model';
import { Model } from './model';
import { ParametreModel } from './parametre-model';

export class TypePublicModel extends ParametreModel implements Model<TypePublicModel> {

  private postes: PosteModel[];

  deserialize(data: any): TypePublicModel {
    for (const property in data) {
      if (this.hasOwnProperty(property)) {
        this[property] = data[property];
      }
    }

    return this;
  }

}
