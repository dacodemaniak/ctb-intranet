import { ByBenevoleStrategy } from './strategies/by-benevole-strategy';
import { ByAssociationStrategy } from './strategies/by-association-strategy';
import { FilterStrategyInterface } from './filter-strategy-interface';
export class StrategyFactory {
  public static getStrategy(filter: string): FilterStrategyInterface {
    if (filter === 'association') {
      return new ByAssociationStrategy();
    }

    return new ByBenevoleStrategy();
  }
}
