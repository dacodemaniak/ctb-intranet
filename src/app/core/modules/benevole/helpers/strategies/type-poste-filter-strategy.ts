import { TypePosteModel } from '../../../../../shared/models/type-poste-model';
import { BenevoleModel } from '../../../../../shared/models/benevole-model';
import { FilterStrategyInterface } from './filter-strategy.interface';

export class TypePosteFilterStrategy implements FilterStrategyInterface {
  public filter(benevoles: BenevoleModel[], comparator: any[]): BenevoleModel[] {
    comparator.forEach((value: any) => {
      benevoles = benevoles.filter((benevole: BenevoleModel) => {
        let isFiltered = false;
        const typesPoste: TypePosteModel[] = benevole.getTypesPoste();
        typesPoste.forEach((typePoste: any) => {
          const model: TypePosteModel = new TypePosteModel().deserialize(typePoste);
          if (model.getId() === value.getId()) {
            isFiltered = true;
          }
        });
        return isFiltered;
      });
    });
    return benevoles;
  }
}
