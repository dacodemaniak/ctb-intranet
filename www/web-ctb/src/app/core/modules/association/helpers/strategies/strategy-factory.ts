import { CitiesFilterStrategy } from './cities-filter-strategy';
import { FilterStrategyInterface } from './filter-strategy.interface';

export class StrategyFactory {
  public static getStrategy(filterType: string): FilterStrategyInterface {

    switch (filterType) {
      case 'cities':
        return new CitiesFilterStrategy();
    }
  }
}
