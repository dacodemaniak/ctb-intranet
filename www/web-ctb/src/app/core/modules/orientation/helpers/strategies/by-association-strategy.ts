import { AssociationModel } from './../../../../../shared/models/association-model';
import { OrientationModel } from '../../models/orientation-model';
import { FilterStrategyInterface } from './../filter-strategy-interface';
export class ByAssociationStrategy implements FilterStrategyInterface{
  filter(orientations: OrientationModel[], comparator: any[]): OrientationModel[] {
    comparator.forEach((value: any) => {
      orientations = orientations.filter((orientation: OrientationModel) => {
        let isFiltered = false;
        const association: AssociationModel = orientation.getAssociation();
        if (association.getId() === value.getId()) {
          isFiltered = true;
        }
        return isFiltered;
      });
    });
    return orientations;
  }
}
