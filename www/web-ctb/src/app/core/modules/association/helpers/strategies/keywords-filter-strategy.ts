import { AssociationModel } from '../../../../../shared/models/association-model';
import { FilterStrategyInterface } from './filter-strategy.interface';

export class KeywordsFilterStrategy implements FilterStrategyInterface {
  public filter(associations: AssociationModel[], comparator: any[]): AssociationModel[] {
    const filtered: AssociationModel[] = [];
    associations.forEach((association: AssociationModel) => {

      if (comparator.findIndex((id: number) => id === association.getId()) !== -1) {
        filtered.push(association);
      }
    });
    associations = [...filtered];
    return associations;
  }
}
