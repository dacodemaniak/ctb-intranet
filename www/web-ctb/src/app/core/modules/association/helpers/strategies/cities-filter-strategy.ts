import { AdresseModel } from '../../../../../shared/models/adresse-model';
import { AssociationModel } from './../../../../../shared/models/association-model';
import { FilterStrategyInterface } from './filter-strategy.interface';

export class CitiesFilterStrategy implements FilterStrategyInterface {
  public filter(associations: AssociationModel[], comparator: any[]): AssociationModel[] {
    comparator.forEach((value: any) => {
      associations = associations.filter((association: AssociationModel) => {
        let isFiltered = false;
        const sieges: AdresseModel[] = association.getAdresses().filter((adresse: AdresseModel) => adresse.getIsSiege());
        if (sieges.length) {
          const siege: AdresseModel = sieges[0];
          if (siege.getCodePostal() === value.codePostal && siege.getVille() === value.ville) {
            isFiltered = true;
          }
        }
        return isFiltered;
      });
    });
    return associations;
  }
}
