
import { KeywordsFilterStrategy } from './keywords-filter-strategy';
import { TypePosteFilterStrategy } from './type-poste-filter-strategy';
import { ModesBenevolatStrategy } from './modes-benevolat-strategy';
import { FilterStrategyInterface } from './filter-strategy.interface';

export class StrategyFactory {
  public static getStrategy(filterType: string): FilterStrategyInterface {

    switch (filterType) {
      case 'keywords':
        return new KeywordsFilterStrategy();
      case 'typePoste':
        return new TypePosteFilterStrategy();
      case 'modeBenevolat':
        return new ModesBenevolatStrategy();
    }
  }
}
