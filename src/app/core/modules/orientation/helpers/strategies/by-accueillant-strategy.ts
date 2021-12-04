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
     const attributions: InstructionInterface[] = [...orientationCopy.getOrientations()].filter(
       (attribution: InstructionInterface) => {
         const benevole: BenevoleModel = new BenevoleModel().deserialize(attribution.benevole);
         const benevoleAccueillant: AccueillantModel = new AccueillantModel().deserialize(benevole.getAccueillant());
         return benevoleAccueillant.getId() === accueillant.getId()
        }
      );
    console.log('After filtering', attributions.length, ' items');
     attributions.forEach((attribution: InstructionInterface) => {
        const benevoleAccueillant: AccueillantModel = new AccueillantModel().deserialize(attribution.benevole.getAccueillant());
        if (benevoleAccueillant.getId() === accueillant.getId()) {
          orientationCopy.setOrientations(attributions);
        }
    });
    filtered.push(orientationCopy);
   });
   return filtered;
  }
}
