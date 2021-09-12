import { Domain } from './../../../../../shared/models/domain';
import { AdresseModel } from '../../../../../shared/models/adresse-model';
import { AssociationModel } from '../../../../../shared/models/association-model';
import { FilterStrategyInterface } from './filter-strategy.interface';

export class DomainFilterStrategy implements FilterStrategyInterface {
  public filter(associations: AssociationModel[], comparator: any[]): AssociationModel[] {
    comparator.forEach((value: any) => {
      associations = associations.filter((association: AssociationModel) => {
        let isFiltered = false;
        const domain: Domain = association.getDomaine();
        if (domain.getId() === value.getId()) {
          isFiltered = true;
        }
        return isFiltered;
      });
    });
    return associations;
  }
}
