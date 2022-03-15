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
    placeholder: 'ContactModel',
    validators: [
      'required'
    ]
  })
  private nom: string;

  /**
   * @var Contact firstname
   */
  @Field({
    placeholder: 'ContactModel'
  })
  private prenom: string;

  /**
   * @var Contact email
   */
  @Field({
    placeholder: 'ContactModel'
  })
  private email: string;

  /**
   * @var Fixed phone number
   */
  @Field({
    placeholder: 'ContactModel'
  })
  private telephoneFixe: string;

  /**
   * @var Cell phone number
   */
  @Field({
    placeholder: 'ContactModel'
  })
  private telephoneMobile: string;

  public constructor() {
    this.nom = '';
    this.prenom = '';
    this.email = '';
    this.telephoneFixe = '';
    this.telephoneMobile = '';
  }

  public getId(): number {
    return this.id;
  }

  public setNom(nom: string): ContactModel {
    this.nom = nom;
    return this;
  }

  public getNom(): string {
    return this.nom;
  }

  public setPrenom(prenom: string): ContactModel {
    this.prenom = prenom;
    return this;
  }

  public getPrenom(): string {
    return this.prenom;
  }

  public setEmail(email: string): ContactModel {
    this.email = email;
    return this;
  }

  public getEmail(): string {
    return this.email;
  }

  public setTelephoneFixe(telephone: string): ContactModel {
    this.telephoneFixe = telephone;
    return this;
  }

  public getTelephoneFixe(): string {
    return this.telephoneFixe;
  }

  public setTelephoneMobile(telephone: string): ContactModel {
    this.telephoneMobile = telephone;
    return this;
  }

  public getTelephoneMobile(): string {
    return this.telephoneMobile;
  }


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
    for (const property in data) {
      if (this.hasOwnProperty(property)) {
        this[property] = data[property];
      }
    }

    return this;
  }
}
