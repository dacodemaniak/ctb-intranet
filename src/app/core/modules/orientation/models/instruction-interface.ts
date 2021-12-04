import { BenevoleModel } from './../../../../shared/models/benevole-model';

export interface InstructionInterface {
    id: number;
    date: moment.Moment;
    reponseAssociation: boolean;
    motifRefusAssociation: string;
    reponseBenevole: boolean;
    motifRefusBenevole: string;
    benevole: BenevoleModel;
}
