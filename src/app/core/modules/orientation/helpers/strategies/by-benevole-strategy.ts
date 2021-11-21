import { OrientationModel } from '../../models/orientation-model';
import { BenevoleModel } from './../../../../../shared/models/benevole-model';
import { FilterStrategyInterface } from './../filter-strategy-interface';
export class ByBenevoleStrategy implements FilterStrategyInterface{
  filter(orientations: OrientationModel[], comparator: any[]): OrientationModel[] {
    let benevole: BenevoleModel = comparator[0];

   const filtered: OrientationModel[] = [];
   orientations.forEach((orientation: OrientationModel) => {
     const orientationCopy: OrientationModel = new OrientationModel().deserialize(orientation);
     const attributions: any[] = [...orientationCopy.getOrientations()].filter((attribution: any) => attribution.benevole.id === benevole.getId());
     attributions.forEach((attribution: any) => {
      if (attribution.benevole.id === benevole.getId()) {
        orientationCopy.setOrientations(attributions);
        filtered.push(orientationCopy);
      }
    });
   });
   return filtered;
  }
}
