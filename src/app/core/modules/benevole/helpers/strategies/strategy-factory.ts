
import { KeywordsFilterStrategy } from './keywords-filter-strategy';
import { TypePosteFilterStrategy } from './type-poste-filter-strategy';
import { ModesBenevolatStrategy } from './modes-benevolat-strategy';
import { DateFilterStrategy } from './date-filter-strategy';
import { FilterStrategyInterface } from './filter-strategy.interface';

export class StrategyFactory {
  public static getStrategy(filterType: string): FilterStrategyInterface {

    switch (filterType) {
      case 'keywords':
        return new KeywordsFilterStrategy();
      case 'typePoste':
        return new TypePosteFilterStrategy();
      case 'date':
        return new DateFilterStrategy();
      case 'modeBenevolat':
        return new ModesBenevolatStrategy();
    }
  }
}
