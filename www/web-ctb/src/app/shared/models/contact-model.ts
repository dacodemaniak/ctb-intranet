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

  /**
   * @var Ligne d'adresse
   */
  @Field({
    placeholder: 'ContactModel',
    validators: [
      'required'
    ]
  })
  private adresse1: string;

  /**
   * @var Ligne d'adresse
   */
  @Field({
    placeholder: 'ContactModel'
  })
  private adresse2: string;

  /**
   * @var Site web
   */
  @Field({
    placeholder: 'ContactModel'
  })
  private siteWeb: string;

  private codePostal: string;

  private ville: string;

  public getId(): number {
    return this.id;
  }

  public setNom(nom: string): ContactModel {
    this.nom = nom;
    return this;
  }
  public setPrenom(prenom: string): ContactModel {
    this.prenom = prenom;
    return this;
  }
  public setEmail(email: string): ContactModel {
    this.email = email;
    return this;
  }

  public setSiteWeb(siteWeb: string): ContactModel {
    this.siteWeb = siteWeb;
    return this;
  }

  public setTelephoneFixe(telephone: string): ContactModel {
    this.telephoneFixe = telephone;
    return this;
  }

  public setTelephoneMobile(telephone: string): ContactModel {
    this.telephoneMobile = telephone;
    return this;
  }

  public setAdresse1(adresse: string): ContactModel {
    this.adresse1 = adresse;
    return this;
  }

  public setAdresse2(adresse: string): ContactModel {
    this.adresse2 = adresse;
    return this;
  }

  public setCodePostal(codePostal: string): ContactModel {
    this.codePostal = codePostal;
    return this;
  }

  public setVille(ville: string): ContactModel {
    this.ville = ville;
    return this;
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
    Object.assign(this, data);

    return this;
  }
}
