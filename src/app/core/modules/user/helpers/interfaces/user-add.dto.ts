import { AssociationModel } from './../../../../../shared/models/association-model';

export interface UserAddDtoInterface {
  username: string;
  email: string;
  password: string;
  association?: AssociationModel;
}
