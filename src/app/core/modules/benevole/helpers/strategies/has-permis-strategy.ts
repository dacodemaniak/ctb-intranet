import { PosteModel } from "../../../../../shared/models/poste-model";
import { MatchingFilterStrategyInterface } from "./matching-filter-strategy-interface";

export class HasPermisStrategy implements MatchingFilterStrategyInterface {
    public filter(poste: PosteModel, value: any): boolean {
        return poste.isPermisConduire() && poste.getTypePermis() === value;
    }
}