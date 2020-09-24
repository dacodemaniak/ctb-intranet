import { Validators } from '@angular/forms';
import { Model } from './model';
import { Field } from './../decorators/model-decorators';

/**
 * ContactModel : Data Model for contacts associated to Assocations
 * @author IDea Factory - Aug. 2020 - jean-luc.a@ideafactory.fr
 * @version 1.0.0
 */

export class ContactModel implements Model<ContactModel> {

  /**
   * @var
   * number - ID from database
   */
  private id?: number;

  /**
   * @var Contact name
   */
  @Field({
    validators: [
      'required'
    ]
  })
  private nom: string;

  /**
   * @var Contact firstname
   */
  @Field()
  private prenom: string;

  /**
   * @var Contact email
   */
  @Field()
  private email: string;

  /**
   * @var Fixed phone number
   */
  @Field()
  private telephoneFixe: string;

  /**
   * @var Cell phone number
   */
  @Field()
  private telephoneMobile: string;

  /**
   * @var Ligne d'adresse
   */
  @Field({
    validators: [
      'required'
    ]
  })
  private adresse1: string;

  /**
   * @var Ligne d'adresse
   */
  @Field()
  private adresse2: string;

  /**
   * @var Site web
   */
  @Field()
  private siteWeb: string;

  public getValue(propertyName: string): any {
    const me: ContactModel = this;
    return me[propertyName];
  }

  public toData(): any {
    const data: any = {};

    for (let property in this) {
      if (this.hasOwnProperty(property)) {
        data[property] = this[property];
      }
    }

    return data;
  }

  public deserialize(data: any): ContactModel {
    Object.assign(this, data);

    return this;
  }
}
