import { BenevoleModel } from './../../../../../shared/models/benevole-model';

export interface FilterStrategyInterface {
  filter(benevoles: BenevoleModel[], comparator: any[]): BenevoleModel[];
}
