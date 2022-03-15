import { PosteModel } from './poste-model';
import { Model } from './model';
import { ParametreModel } from './parametre-model';

import { Field } from './../decorators/model-decorators';
export class TrancheAgeModel extends ParametreModel implements Model<TrancheAgeModel> {

  @Field({
    placeholder: 'ParametreModel',
    validators: [
      'required'
    ]
  })
  private trancheInferieure: number;

  @Field({
    placeholder: 'ParametreModel',
    validators: [
      'required'
    ]
  })
  private trancheSuperieure: number;

  //private postes: PosteModel[];

  public getTrancheInferieure(): number {
    return this.trancheInferieure;
  }

  public setTrancheInferieure(tranche: number): TrancheAgeModel {
    this.trancheInferieure = tranche;
    return this;
  }

  public getTrancheSuperieure(): number {
    return this.trancheSuperieure;
  }

  public setTrancheSuperieure(tranche: number): TrancheAgeModel {
    this.trancheSuperieure = tranche;
    return this;
  }

  deserialize(data: any): TrancheAgeModel {
    for (const property in data) {
      if (this.hasOwnProperty(property)) {
        this[property] = data[property];
      }
    }

    return this;
  }

}
