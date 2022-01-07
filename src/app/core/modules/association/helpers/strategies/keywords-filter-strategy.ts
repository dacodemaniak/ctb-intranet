import { KeywordModel } from 'src/app/shared/models/keyword-model';
import { AssociationModel } from '../../../../../shared/models/association-model';
import { FilterStrategyInterface } from './filter-strategy.interface';

export class KeywordsFilterStrategy implements FilterStrategyInterface {
  public filter(associations: AssociationModel[], comparator: any[]): AssociationModel[] {
    comparator.forEach((value: any) => {
      associations = associations.filter((association: AssociationModel) => {
        return association.getId() === value;
      });
    });
    return associations;
  }
}
