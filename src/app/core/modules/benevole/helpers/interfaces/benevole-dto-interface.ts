import { AccueillantModel } from './../../../../../shared/models/accueillant-model';
import { ModeBenevolatModel } from './../../../../../shared/models/mode-benevolat-model';
import { TypePosteModel } from './../../../../../shared/models/type-poste-model';
import { SituationSocialeModel } from './../../../../../shared/models/situation-sociale-model';
import { NiveauEtudeModel } from './../../../../../shared/models/niveau-etude-model';
import { CategorieProfessionnelleModel } from './../../../../../shared/models/categorie-professionnelle-model';
import { PrescripteurModel } from './../../../../../shared/models/prescripteur-model';
import { BenevoleModel } from './../../../../../shared/models/benevole-model';
import { TrancheAgeModel } from 'src/app/shared/models/tranche-age-model';
export interface BenevoleDtoInterface {
  benevole: BenevoleModel;
  prescripteur: PrescripteurModel;
  accueillant: AccueillantModel;
  categorie: CategorieProfessionnelleModel;
  niveau: NiveauEtudeModel;
  trancheAge: TrancheAgeModel;
  situation: SituationSocialeModel;
  typesPoste: TypePosteModel[];
  modes: ModeBenevolatModel[];
  affectations: any[];
}
