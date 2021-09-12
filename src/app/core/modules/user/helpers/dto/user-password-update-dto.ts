import { EnigmaService } from './../../../../../shared/services/enigma.service';

export class UserPasswordUpdateDto {
  private id: number;
  private password: string;

  public constructor() {}

  public deserialize(datas: any, cryptEngine: EnigmaService): UserPasswordUpdateDto {
    this.id = datas.id;
    this.password = cryptEngine.getEncrypted(datas.password);

    return this;
  }
}
