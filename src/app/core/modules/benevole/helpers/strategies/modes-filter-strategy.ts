import { ModeBenevolatModel } from "../../../../../shared/models/mode-benevolat-model";
import { PosteModel } from "../../../../../shared/models/poste-model";
import { MatchingFilterStrategyInterface } from "./matching-filter-strategy-interface";

export class ModesFilterStrategy implements MatchingFilterStrategyInterface {
    public filter(poste: PosteModel, value: any): boolean {
        const mode: ModeBenevolatModel = poste.getMode();
        return value.findIndex((item: ModeBenevolatModel) => item.getCode() === mode.getCode()) !== -1;
    }
}