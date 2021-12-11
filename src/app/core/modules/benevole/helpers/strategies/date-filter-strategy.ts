import { TypePosteModel } from '../../../../../shared/models/type-poste-model';
import { BenevoleModel } from '../../../../../shared/models/benevole-model';
import { FilterStrategyInterface } from './filter-strategy.interface';
import * as moment from 'moment';

export class DateFilterStrategy implements FilterStrategyInterface {
  public filter(benevoles: BenevoleModel[], comparator: any): BenevoleModel[] {
    console.log(`Got ${JSON.stringify(benevoles)}`)
    const beginDate: moment.Moment = moment(comparator.beginDate);
    const endDate: moment.Moment = moment(comparator.endDate);

    return benevoles.filter((benevole: any) => moment(benevole.dateAccueil).isSameOrAfter(beginDate) && moment(benevole.dateAccueil).isSameOrBefore(endDate));
  }
}
