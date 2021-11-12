import { AssociationModel } from './../../../../shared/models/association-model';
import { ModeBenevolatModel } from '../../../../shared/models/mode-benevolat-model';
import { TypePosteModel } from '../../../../shared/models/type-poste-model';

export interface PosteInterface {
  id: number;
  association: AssociationModel;
  objet: string;
  modeBenevolat: ModeBenevolatModel;
  typePoste: TypePosteModel;
  isActive: boolean;
  isDeletable: boolean;
}
