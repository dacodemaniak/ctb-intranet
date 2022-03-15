import { IAssociation } from "./i-association";
import { IModeBenevolat } from './i-mode-benevolat';
import { ITrancheAge } from './i-tranche-age';
import { ITypePoste } from './i-type-poste';
import { ITypePublic } from './i-type-public';

export interface IPoste {
    id?: number;
    description: string;
    contactPublic: boolean;
    sexe: number;
    competenceProSouhaitee: boolean;
    permisConduire: boolean;
    typePermis: number;
    nbPoste: number;
    formationAssuree: boolean;
    vehiculePersonnel: boolean;
    fraisRembourses: boolean;
    planning: string;
    accesTransport: string;
  
    association: IAssociation;
  
    mode: IModeBenevolat;
    type: ITypePoste;
    tranches: ITrancheAge[];
    publics: ITypePublic[];
  
    dateCreation: Date;
  
    isActive: boolean;
  
    isDeletable: boolean;
}
