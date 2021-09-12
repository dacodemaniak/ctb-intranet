import { BenevoleModel } from './../../../../../shared/models/benevole-model';
import { FilterStrategyInterface } from './filter-strategy.interface';

export class KeywordsFilterStrategy implements FilterStrategyInterface {
  public filter(benevoles: BenevoleModel[], comparator: any[]): BenevoleModel[] {
    const filtered: BenevoleModel[] = [];
    benevoles.forEach((benevole: BenevoleModel) => {

      if (comparator.findIndex((id: number) => id === benevole.getId()) !== -1) {
        filtered.push(benevole);
      }
    });
    benevoles = [...filtered];
    return benevoles;
  }
}
