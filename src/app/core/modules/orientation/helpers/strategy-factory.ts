import { ByBenevoleStrategy } from './strategies/by-benevole-strategy';
import { ByAssociationStrategy } from './strategies/by-association-strategy';
import { ByAccueillantStrategy } from './strategies/by-accueillant-strategy';
import { ByDatesStrategy } from './strategies/by-dates-strategy';

import { FilterStrategyInterface } from './filter-strategy-interface';
export class StrategyFactory {
  public static getStrategy(filter: string): FilterStrategyInterface {
    if (filter === 'association') {
      return new ByAssociationStrategy();
    } else if (filter === 'accueillant') {
      return new ByAccueillantStrategy();
    } else if (filter === 'date') {
      return new ByDatesStrategy();
    }

    return new ByBenevoleStrategy();
  }
}
