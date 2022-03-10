import { KeywordModel } from 'src/app/shared/models/keyword-model';
import { AssociationModel } from '../../../../../shared/models/association-model';
import { FilterStrategyInterface } from './filter-strategy.interface';

export class KeywordsFilterStrategy implements FilterStrategyInterface {
  public filter(associations: AssociationModel[], comparator: any[]): AssociationModel[] {
    let filtered: AssociationModel[] = [];
    comparator.forEach((value: any) => {
      filtered.push(associations.find((obj: AssociationModel) => obj.getId() === value));
    });
    return filtered;
  }
}
