import { PosteModel } from "../../../../../shared/models/poste-model";
import { TypePosteModel } from "../../../../../shared/models/type-poste-model";
import { MatchingFilterStrategyInterface } from "./matching-filter-strategy-interface";

export class TypesPosteStrategy implements MatchingFilterStrategyInterface {
    public filter(poste: PosteModel, value: any): boolean {
        const typePoste: TypePosteModel = poste.getType();

        return value.findIndex((item: TypePosteModel) => item.getCode() === typePoste.getCode()) !== -1;
    }
}