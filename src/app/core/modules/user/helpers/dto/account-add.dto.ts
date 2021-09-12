import { AccountAddDtoInterface } from './../interfaces/account-add.dto';
import { UserAddDto } from './user-add.dto';

export class AccountAddDto extends UserAddDto implements AccountAddDtoInterface {
  public accueillantId: number;

  public constructor() {
    super();
  }

  public setAccueillantId(id: number): AccountAddDto {
    this.accueillantId = id;
    return this;
  }
}
