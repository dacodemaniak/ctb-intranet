import { AccueillantModel } from 'src/app/shared/models/accueillant-model';
import { InstructionInterface } from '../../models/instruction-interface';
import { OrientationModel } from '../../models/orientation-model';
import { BenevoleModel } from './../../../../../shared/models/benevole-model';
import { FilterStrategyInterface } from './../filter-strategy-interface';
export class ByBenevoleStrategy implements FilterStrategyInterface{
  filter(orientations: OrientationModel[], comparator: any[]): OrientationModel[] {

    const benevole: BenevoleModel = new BenevoleModel().deserialize(comparator[0]);
    let orientationClone: OrientationModel[] = [];

    comparator.forEach((value: any) => {
      orientationClone = orientations.filter((orientation: OrientationModel) => {
        const isFiltered = orientation.getOrientations().filter((instruction: InstructionInterface) => {
          
          const theBenevole: BenevoleModel = new BenevoleModel().deserialize(instruction.benevole);
          
          return benevole.getId() === theBenevole.getId()
        }).length;
        return isFiltered;
      });
    });
    return orientationClone;
  }
}
