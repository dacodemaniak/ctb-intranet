import { PosteModel } from './poste-model';
import { Model } from './model';
import { ParametreModel } from './parametre-model';

export class TypePosteModel extends ParametreModel implements Model<TypePosteModel> {

  //private postes: PosteModel[];

  deserialize(data: any): TypePosteModel {
    if (data) {
      for (const property in data) {
        if (this.hasOwnProperty(property)) {
          this[property] = data[property];
        }
      }

      if (data.hasOwnProperty('id')) {
        // tslint:disable-next-line:no-string-literal
        this['id'] = data.id;
      }
    }
    return this;
  }

}
