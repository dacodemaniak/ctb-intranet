import { Model } from './model';
import { ParametreModel } from './parametre-model';

import { Field } from './../decorators/model-decorators';
export class KeywordModel extends ParametreModel implements Model<KeywordModel> {

  private motCle: string;


  public getId(): number {
    return this.id;
  }

  public setMotCle(keyword: string): KeywordModel {
    this.motCle = keyword;
    return this;
  }

  public getMotCle(): string {
    return this.motCle;
  }

  public deserialize(data: any): KeywordModel {
    for (const property in data) {
      if (this.hasOwnProperty(property)) {
        this[property] = data[property];
      }
    }

    return this;
  }

}
