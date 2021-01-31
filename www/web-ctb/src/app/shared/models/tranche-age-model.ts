import { PosteModel } from './poste-model';
import { Model } from './model';
import { ParametreModel } from './parametre-model';

export class TrancheAgeModel extends ParametreModel implements Model<TrancheAgeModel> {

  private trancheInferieure: number;
  private trancheSuperieure: number;

  private postes: PosteModel[];

  deserialize(data: any): TrancheAgeModel {
    Object.assign(this, data);

    return this;
  }

}
