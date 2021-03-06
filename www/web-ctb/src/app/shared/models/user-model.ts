import { AssociationModel } from './association-model';
import { Model } from './model';

export class UserModel implements Model<UserModel> {

  private id?: number;

  private username: string;

  private email: string;

  private isAdmin: boolean;

  private password: string;

  private association: AssociationModel;

  private token: string;

  public constructor() {}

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

  public getIsAdmin(): boolean {
    return this.isAdmin;
  }

  public getToken(): string {
    return this.token;
  }

  deserialize(data: any): UserModel {
    Object.assign(this, data);

    if (data.hasOwnProperty('association')) {
      this.association = new AssociationModel().deserialize(data.association);
    }
    return this;
  }
}
