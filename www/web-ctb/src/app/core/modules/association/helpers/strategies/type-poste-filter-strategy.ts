import { TypePosteModel } from '../../../../../shared/models/type-poste-model';
import { AssociationModel } from '../../../../../shared/models/association-model';
import { FilterStrategyInterface } from './filter-strategy.interface';

export class TypePosteFilterStrategy implements FilterStrategyInterface {
  public filter(associations: AssociationModel[], comparator: any[]): AssociationModel[] {
    comparator.forEach((value: any) => {
      associations = associations.filter((association: AssociationModel) => {
        let isFiltered = false;
        const typesPoste: TypePosteModel[] = association.getTypesPoste();
        typesPoste.forEach((typePoste: TypePosteModel) => {
          if (typePoste.getId() === value.getId()) {
            isFiltered = true;
          }
        });
        return isFiltered;
      });
    });
    return associations;
  }
}
