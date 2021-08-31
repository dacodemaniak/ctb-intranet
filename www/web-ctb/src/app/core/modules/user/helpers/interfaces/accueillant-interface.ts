import * as moment from 'moment';
import { UserModel } from './../../../../../shared/models/user-model';

export interface AccueillantInterface {
  id: number;
  entree: moment.Moment;
  nom: string;
  prenom: string;
  telephone: string;
  email: string;
  code: string;
  user: UserModel;
  isActive: boolean;
}
