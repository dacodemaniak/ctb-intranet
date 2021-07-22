import { KeywordModel } from 'src/app/shared/models/keyword-model';
import { AssociationModel } from '../../../../../shared/models/association-model';
import { FilterStrategyInterface } from './filter-strategy.interface';

export class KeywordsFilterStrategy implements FilterStrategyInterface {
  public filter(associations: AssociationModel[], comparator: any[]): AssociationModel[] {
    comparator.forEach((value: any) => {
      associations = associations.filter((association: AssociationModel) => {
        let isFiltered = false;
        const keywords: KeywordModel[] = association.getMotsCles();
        keywords.forEach((keyword: KeywordModel) => {
          if (keyword.getId() === value.getId()) {
            isFiltered = true;
          }
        });
        return isFiltered;
      });
    });
    return associations;
  }
}
