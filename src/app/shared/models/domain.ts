import { Model } from './model';
import { ParametreModel } from './parametre-model';

export class Domain extends ParametreModel implements Model<Domain> {


  deserialize(data: any): Domain {

    for (const property in data) {
      if (this.hasOwnProperty(property)) {
        this[property] = data[property];
      }
    }

    return this;
  }
}
