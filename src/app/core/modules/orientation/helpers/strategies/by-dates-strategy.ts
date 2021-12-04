import * as moment from 'moment';
import { AssociationModel } from '../../../../../shared/models/association-model';
import { InstructionInterface } from '../../models/instruction-interface';
import { OrientationModel } from '../../models/orientation-model';
import { FilterStrategyInterface } from '../filter-strategy-interface';
export class ByDatesStrategy implements FilterStrategyInterface{
  filter(orientations: OrientationModel[], comparator: any[]): OrientationModel[] {
    comparator.forEach((value: any) => {
      orientations = orientations.filter((orientation: OrientationModel) => {
        console.log(`Filtering : ${JSON.stringify(orientation.getOrientations())} against ${JSON.stringify(value)}`);
        const instructions = orientation.getOrientations().filter((instruction: InstructionInterface) => {
          const instructionDate: moment.Moment = moment(instruction.date);
          const beginDate: moment.Moment = moment(value.beginDate);
          const endDate: moment.Moment = moment(value.endDate);
          if (beginDate.isBefore(instructionDate) && endDate.isAfter(instructionDate)) {
            return true;
          }
          return false;
        });
        
        return instructions.length;
      });
    });
    return orientations;
  }
}
