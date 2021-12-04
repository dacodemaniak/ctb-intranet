import { ModeBenevolatModel } from "../../../../../shared/models/mode-benevolat-model";
import { BenevoleModel } from './../../../../../shared/models/benevole-model';
import { FilterStrategyInterface } from './filter-strategy.interface';

export class ModesBenevolatStrategy implements FilterStrategyInterface {
    public filter(benevoles: BenevoleModel[], comparator: any[]): BenevoleModel[] {
        comparator.forEach((value: any) => {
          benevoles = benevoles.filter((benevole: BenevoleModel) => {
            let isFiltered = false;
            const modesBenevolat: ModeBenevolatModel[] = benevole.getModes();
            modesBenevolat.forEach((modeBenevolat: any) => {
              const model: ModeBenevolatModel = new ModeBenevolatModel().deserialize(modeBenevolat);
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