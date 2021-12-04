import { AccueillantModel } from 'src/app/shared/models/accueillant-model';
import { InstructionInterface } from '../../models/instruction-interface';
import { OrientationModel } from '../../models/orientation-model';
import { BenevoleModel } from './../../../../../shared/models/benevole-model';
import { FilterStrategyInterface } from './../filter-strategy-interface';
export class ByBenevoleStrategy implements FilterStrategyInterface{
  filter(orientations: OrientationModel[], comparator: any[]): OrientationModel[] {
    const accueillant: AccueillantModel = new AccueillantModel().deserialize(comparator[0]);
    let orientationClone: OrientationModel[] = [];

    comparator.forEach((value: any) => {
      orientationClone = orientations.filter((orientation: OrientationModel) => {
        const isFiltered = orientation.getOrientations().filter((instruction: InstructionInterface) => {
          return instruction.benevole.getAccueillant().getId() === accueillant.getId()
        }).length;
        return isFiltered;
      });
    });
    console.log(`Returns : ${orientationClone.length} orientations`);
    return orientationClone;
  }
}
