import { Model } from './model';
import { Field } from './../decorators/model-decorators';

export class AdresseModel implements Model<AdresseModel>{

  /**
   * @var
   * number - ID from database
   */
  private id?: number;

  @Field({
    placeholder: 'AdresseModel',
    validators: [
      'requiredTrue'
    ]
  })
  private isSiege: boolean;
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

  @Field({
    placeholder: 'AdresseModel',
    isDisabled: true
  })
  private codePostal: string;

  @Field({
    placeholder: 'AdresseModel',
    isDisabled: true,
    validators: [
      'required'
    ]
  })
  private ville: string;


  public constructor() {
    this.isSiege = true;
    this.adresse1 = '';
    this.adresse2 = '';
    this.email = '';
    this.codePostal = '';
    this.ville = '';
  }

  public getId(): number {
    return this.id;
  }

  public setId(id: number): AdresseModel {
    this.id = id;
    return this;
  }

  public getIsSiege(): boolean {
    return this.isSiege;
  }

  public setIsSiege(isSiege: boolean): AdresseModel {
    this.isSiege = isSiege;
    return this;
  }

  public setEmail(email: string): AdresseModel {
    this.email = email;
    return this;
  }

  public getEmail(): string {
    return this.email;
  }

  public setAdresse1(adresse: string): AdresseModel {
    this.adresse1 = adresse;
    return this;
  }

  public getAdresse1(): string {
    return this.adresse1;
  }

  public setAdresse2(adresse: string): AdresseModel {
    this.adresse2 = adresse;
    return this;
  }

  public getAdresse2(): string {
    return this.adresse2;
  }

  public setCodePostal(codePostal: string): AdresseModel {
    this.codePostal = codePostal;
    return this;
  }

  public getCodePostal(): string {
    return this.codePostal;
  }

  public setVille(ville: string): AdresseModel {
    this.ville = ville;
    return this;
  }

  public getVille(): string {
    return this.ville;
  }

  public deserialize(data: any): AdresseModel {
    for (const property in data) {
      if (this.hasOwnProperty(property)) {
        this[property] = data[property];
      }
    }
    if (data.hasOwnProperty('id')) {
      this.id = data.id;
    }
    return this;
  }

}
