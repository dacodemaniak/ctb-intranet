import { PosteModel } from "../../../../../shared/models/poste-model";
import { MatchingFilterStrategyInterface } from "./matching-filter-strategy-interface";

export class VehiculePersoStrategy implements MatchingFilterStrategyInterface {
    public filter(poste: PosteModel, value: any): boolean {
        return poste.isVehiculePersonnel();
    }
}