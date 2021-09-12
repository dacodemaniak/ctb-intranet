import { Model } from './model';
import { ParametreModel } from './parametre-model';

export class Domain extends ParametreModel implements Model<Domain> {


  deserialize(data: any): Domain {

    Object.assign(this, data);

    return this;
  }
}
