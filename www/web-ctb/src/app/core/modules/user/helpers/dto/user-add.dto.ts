import { EnigmaService } from './../../../../../shared/services/enigma.service';
import { FormGroup } from "@angular/forms";
import { UserAddDtoInterface } from "./../interfaces/user-add.dto";

export class UserAddDto implements UserAddDtoInterface {
  public username: string;
  public email: string;
  public password: string;
  public association: any;

  public constructor() {
    this.username = '';
    this.email = '';
    this.password = '';
    this.association = null;
  }

  public encrypt(password: string, cryptEngine: EnigmaService): UserAddDto {
    // Encrypt password
    this.password = cryptEngine.getEncrypted(password);

    return this;
  }

  public deserialize(formData: any): UserAddDto {
    for (const property in formData) {
      if (this.hasOwnProperty(property) && property !== 'password') {
        this[property] = formData[property];
      }
    }

    return this;
  }
}
