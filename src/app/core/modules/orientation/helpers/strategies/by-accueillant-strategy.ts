import { OrientationModel } from '../../models/orientation-model';
import { BenevoleModel } from '../../../../../shared/models/benevole-model';
import { FilterStrategyInterface } from '../filter-strategy-interface';
import { AccueillantModel } from '../../../../../shared/models/accueillant-model';
import { InstructionInterface } from '../../models/instruction-interface';
export class ByAccueillantStrategy implements FilterStrategyInterface{
  filter(orientations: OrientationModel[], comparator: any[]): OrientationModel[] {
    const accueillant: AccueillantModel = comparator[0];

   const filtered: OrientationModel[] = [];

   orientations.forEach((orientation: OrientationModel) => {
     const orientationCopy: OrientationModel = new OrientationModel().deserialize(orientation);
     const attributions: any[] = [...orientationCopy.getOrientations()].filter((attribution: any) => attribution.benevole.getAccueillant.getId() === accueillant.getId());
     attributions.forEach((attribution: any) => {
      if (attribution.benevole.getAccueillant.getId() === accueillant.getId()) {
        orientationCopy.setOrientations(attributions);
        filtered.push(orientationCopy);
      }
    });
   });
   return filtered;
  }
}
