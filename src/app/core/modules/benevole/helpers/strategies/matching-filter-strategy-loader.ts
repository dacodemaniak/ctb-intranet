import { HasPermisStrategy } from "./has-permis-strategy";
import { VehiculePersoStrategy } from './vehicule-perso-strategy';

import { MatchingFilterStrategyInterface } from "./matching-filter-strategy-interface";

export class MatchingFilterStrategyLoader {
    public static load(filterType: string): MatchingFilterStrategyInterface {
        if (filterType === 'hasPermis') {
            return new HasPermisStrategy();
        }

        if (filterType === 'vehiculePerso') {
            return new VehiculePersoStrategy();
        }
    }
}