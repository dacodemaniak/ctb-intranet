
import { CitiesFilterStrategy } from './cities-filter-strategy';
import { DomainFilterStrategy } from './domain-filter-strategy';
import { KeywordsFilterStrategy } from './keywords-filter-strategy';
import { TypePosteFilterStrategy } from './type-poste-filter-strategy';

import { FilterStrategyInterface } from './filter-strategy.interface';

export class StrategyFactory {
  public static getStrategy(filterType: string): FilterStrategyInterface {

    switch (filterType) {
      case 'cities':
        return new CitiesFilterStrategy();
      case 'domain':
        return new DomainFilterStrategy();
      case 'keywords':
        return new KeywordsFilterStrategy();
      case 'typePoste':
        return new TypePosteFilterStrategy();
    }
  }
}
