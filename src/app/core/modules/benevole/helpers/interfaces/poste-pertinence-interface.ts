import { BenevoleModel } from './../../../../../shared/models/benevole-model';
import { AssociationModel } from './../../../../../shared/models/association-model';
import { PosteModel } from './../../../../../shared/models/poste-model';
export interface PostePertinenceInterface {
  poste: PosteModel;
  benevole: BenevoleModel;

  identity: number; // Based on sexe, âge

  proximite: number; // Poor evaluation on zipCode and City

  mobility: number; // Ratio on Permis properties

  experience: number; // Ratio based on dejaPratique

  modeBenevolat: number; // Based on modeBenevolat

  typePoste: number;

  globalPertinence: number;

  evaluate(): void;

}
