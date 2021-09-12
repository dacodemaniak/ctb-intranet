import { ModeBenevolatModel } from './../../../../../shared/models/mode-benevolat-model';
import { PosteModel } from './../../../../../shared/models/poste-model';
import { TrancheAgeModel } from './../../../../../shared/models/tranche-age-model';
import { TypePublicModel } from './../../../../../shared/models/type-public-model';
import { TypePosteModel } from './../../../../../shared/models/type-poste-model';
import { AssociationModel } from './../../../../../shared/models/association-model';
export interface AddPosteInterface {
  poste: PosteModel;
  association: AssociationModel;
  typePoste: TypePosteModel;
  typesPublic: TypePublicModel[];
  tranchesAge: TrancheAgeModel[];
  modeBenevolat: ModeBenevolatModel;

}
