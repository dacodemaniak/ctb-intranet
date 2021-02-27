import { AssociationModel } from './association-model';
import { Model } from './model';

export class UserModel implements Model<UserModel> {

  private id?: number;

  private username: string;

  private email: string;

  private password?: string;

  private association?: AssociationModel;

  public getId(): number | null {
    return this.id;
  }

  public getUsername(): string {
    return this.username;
  }

  public getEmail(): string {
    return this.email;
  }

  public getAssociation(): AssociationModel | null {
    return this.association;
  }

  deserialize(data: any): UserModel {
    throw new Error('Method not implemented.');
  }
}
