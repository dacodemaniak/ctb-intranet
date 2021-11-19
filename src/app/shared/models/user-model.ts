import { AssociationModel } from './association-model';
import { Model } from './model';
import { Field } from './../decorators/model-decorators';

export class UserModel implements Model<UserModel> {

  private id?: number;

  @Field({
    placeholder: 'UserModel',
    validators: [
      'required'
    ]
  })
  private username: string;

  @Field({
    placeholder: 'UserModel',
    validators: [
      'required'
    ]
  })
  private email: string;

  private isAdmin: boolean;

  private password: string;

  @Field({
    placeholder: 'UserModel'
  })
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

  public getIsAccueillant(): boolean {
    return this.getAssociation().getId() === 0;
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
