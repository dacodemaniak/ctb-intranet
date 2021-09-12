import { UserAddDtoInterface } from './user-add.dto';

export interface AccountAddDtoInterface extends UserAddDtoInterface {
  accueillantId: number;
}
