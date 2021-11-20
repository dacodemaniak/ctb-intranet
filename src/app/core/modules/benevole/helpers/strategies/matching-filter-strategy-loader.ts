import { HasPermisStrategy } from "./has-permis-strategy";
import { VehiculePersoStrategy } from './vehicule-perso-strategy';
import { ModesFilterStrategy } from './modes-filter-strategy';
import { TypesPosteStrategy } from './types-poste-strategy';

import { MatchingFilterStrategyInterface } from "./matching-filter-strategy-interface";

export class MatchingFilterStrategyLoader {
    public static load(filterType: string): MatchingFilterStrategyInterface {
        if (filterType === 'hasPermis') {
            return new HasPermisStrategy();
        }

        if (filterType === 'vehiculePerso') {
            return new VehiculePersoStrategy();
        }

        if (filterType === 'modes') {
            return new ModesFilterStrategy();
        }

        if (filterType === 'typesPoste') {
            return new TypesPosteStrategy();
        }
    }
}