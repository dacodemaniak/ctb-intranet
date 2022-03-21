import { PosteModel } from './poste-model';
import { Model } from './model';
import { ParametreModel } from './parametre-model';

export class TypePosteModel extends ParametreModel implements Model<TypePosteModel> {

  //private postes: PosteModel[];

  deserialize(data: any): TypePosteModel {
    if (data) {
      Object.assign(this, data);

      if (data.hasOwnProperty('id')) {
        // tslint:disable-next-line:no-string-literal
        this['id'] = data.id;
      }
    }
    return this;
  }

}
