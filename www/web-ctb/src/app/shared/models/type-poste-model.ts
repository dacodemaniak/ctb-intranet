import { PosteModel } from './poste-model';
import { Model } from './model';
import { ParametreModel } from './parametre-model';

export class TypePosteModel extends ParametreModel implements Model<TypePosteModel> {

  private postes: PosteModel[];

  deserialize(data: any): TypePosteModel {
    throw new Error('Method not implemented.');
  }

}
