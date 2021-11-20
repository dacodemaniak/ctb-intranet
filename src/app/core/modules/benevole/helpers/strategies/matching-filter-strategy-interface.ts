import { PosteModel } from './../../../../../shared/models/poste-model';

export interface MatchingFilterStrategyInterface {
    filter(poste: PosteModel, matchingValue: any): boolean;
}