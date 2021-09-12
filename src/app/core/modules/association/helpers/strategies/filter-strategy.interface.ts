import { AssociationModel } from './../../../../../shared/models/association-model';

export interface FilterStrategyInterface {
  filter(associations: AssociationModel[], comparator: any[]): AssociationModel[];
}
