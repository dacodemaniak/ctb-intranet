import { Model } from './model';
import { Field } from './../decorators/model-decorators';

export class AdresseModel implements Model<AdresseModel>{

  /**
   * @var
   * number - ID from database
   */
  private id?: number;

  /**
   * @var Ligne d'adresse
   */
  @Field({
    placeholder: 'AdresseModel',
    validators: [
      'required'
    ]
  })
  private adresse1: string;

  /**
   * @var Ligne d'adresse
   */
  @Field({
    placeholder: 'AdresseModel'
  })
  private adresse2: string;

  /**
   * @var Site web
   */
  @Field({
    placeholder: 'AdresseModel'
  })
  private siteWeb: string;

  /**
   * @var Contact email
   */
    @Field({
    placeholder: 'AdresseModel'
  })
  private email: string;

  private codePostal: string;

  private ville: string;


  public constructor() {
    this.adresse1 = '';
    this.adresse2 = '';
    this.email = '';
  }

  public getId(): number {
    return this.id;
  }

  public setEmail(email: string): AdresseModel {
    this.email = email;
    return this;
  }

  public setAdresse1(adresse: string): AdresseModel {
    this.adresse1 = adresse;
    return this;
  }

  public setAdresse2(adresse: string): AdresseModel {
    this.adresse2 = adresse;
    return this;
  }

  public setCodePostal(codePostal: string): AdresseModel {
    this.codePostal = codePostal;
    return this;
  }

  public setVille(ville: string): AdresseModel {
    this.ville = ville;
    return this;
  }

  public deserialize(data: any): AdresseModel {
    for (const property in data) {
      if (this.hasOwnProperty(property)) {
        this[property] = data[property];
      }
    }

    return this;
  }

}
