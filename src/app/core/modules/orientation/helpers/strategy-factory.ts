import { ByBenevoleStrategy } from './strategies/by-benevole-strategy';
import { ByAssociationStrategy } from './strategies/by-association-strategy';
import { ByAccueillantStrategy } from './strategies/by-accueillant-strategy';
import { FilterStrategyInterface } from './filter-strategy-interface';
export class StrategyFactory {
  public static getStrategy(filter: string): FilterStrategyInterface {
    if (filter === 'association') {
      return new ByAssociationStrategy();
    } else if (filter === 'accueillant') {
      return new ByAccueillantStrategy();
    }

    return new ByBenevoleStrategy();
  }
}
