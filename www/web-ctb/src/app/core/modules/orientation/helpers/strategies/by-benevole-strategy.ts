import { OrientationModel } from '../../models/orientation-model';
import { FilterStrategyInterface } from './../filter-strategy-interface';
export class ByBenevoleStrategy implements FilterStrategyInterface{
  filter(orientations: OrientationModel[], comparator: any[]): OrientationModel[] {
    comparator.forEach((value: any) => {
      orientations = orientations.filter((orientation: OrientationModel) => {
        let isFiltered = false;
        const attributions: any = orientation.getOrientations();
        attributions.forEach((attribution: any) => {
          if (attribution.benevole.id === value.getId()) {
            isFiltered = true;
          }
        });
        return isFiltered;
      });
    });
    return orientations;
  }
}
