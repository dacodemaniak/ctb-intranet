import { UserModel } from './user-model';
import { Model } from './model';
import { Field } from './../decorators/model-decorators';
import * as moment from 'moment';

export class AccueillantModel implements Model<AccueillantModel> {
  private id?: number;

  @Field({
    placeholder: 'AccueillantModel',
    validators: [
      'required'
    ]
  })
  private code = '';

  @Field({
    placeholder: 'AccueillantModel',
    validators: [
      'required'
    ]
  })
  private nom = '';

  @Field({
    placeholder: 'AccueillantModel',
  })
  private prenom = '';

  @Field({
    placeholder: 'AccueillantModel',
  })
  private email = '';

  @Field({
    placeholder: 'AccueillantModel',
  })
  private telephoneFixe = '';

  @Field({
    placeholder: 'AccueillantModel',
  })
  private telephoneMobile = '';

  @Field({
    placeholder: 'AccueillantModel',
    validators: [
      'required'
    ]
  })
  private adresse1 = '';

  @Field({
    placeholder: 'AccueillantModel',
  })
  private adresse2 = '';

  @Field({
    placeholder: 'AccueillantModel',
    isDisabled: true
  })
  private codePostal = '';

  @Field({
    placeholder: 'AccueillantModel',
    isDisabled: true
  })
  private ville = '';

  @Field({
    placeholder: 'AccueillantModel',
  })
  private occupation = '';

  @Field({
    placeholder: 'AccueillantModel',
    validators: [
      'required'
    ]
  })
  private entree: moment.Moment = moment();

  @Field({
    placeholder: 'AccueillantModel',
  })
  private sortie: moment.Moment = null;

  @Field({
    placeholder: 'AccueillantModel'
  })
  private isStagiaire = true;

  @Field({
    placeholder: 'AccueillantModel'
  })
  private isActive = true;

  private user: UserModel = null;

  public getId(): number {
    return this.id;
  }

  public getCode(): string {
    return this.code;
  }

  public setCode(code: string): AccueillantModel {
    this.code = code;
    return this;
  }
  public getNom(): string {
    return this.nom;
  }

  public setNom(nom: string): AccueillantModel {
    this.nom = nom;
    return this;
  }

  public getPrenom(): string {
    return this.prenom;
  }

  public setPrenom(prenom: string): AccueillantModel {
    this.prenom = prenom;
    return this;
  }

  public getEmail(): string {
    return this.email;
  }

  public getTelephoneFixe(): string {
    return this.telephoneFixe;
  }

  public setTelephoneFixe(telephone: string): AccueillantModel {
    this.telephoneFixe = telephone;
    return this;
  }

  public getTelephoneMobile(): string {
    return this.telephoneMobile;
  }

  public setTelephoneMobile(telephone: string): AccueillantModel {
    this.telephoneMobile = telephone;
    return this;
  }

  public getAdresse1(): string {
    return this.adresse1;
  }

  public setAdresse1(adresse: string): AccueillantModel {
    this.adresse1 = adresse;
    return this;
  }

  public getAdresse2(): string {
    return this.adresse2;
  }

  public setAdresse2(adresse: string): AccueillantModel {
    this.adresse2 = adresse;
    return this;
  }

  public getCodePostal(): string {
    return this.codePostal;
  }

  public setCodePostal(codePostal: string): AccueillantModel {
    this.codePostal = codePostal;
    return this;
  }

  public getVille(): string {
    return this.ville;
  }

  public setVille(ville: string): AccueillantModel {
    this.ville = ville;
    return this;
  }

  public getOccupation(): string {
    return this.occupation;
  }

  public setOccupation(occupation: string): AccueillantModel {
    this.occupation = occupation;

    return this;
  }

  public getEntree(): moment.Moment {
    return this.entree;
  }

  public setEntree(date: moment.Moment): AccueillantModel {
    this.entree = date;
    return this;
  }

  public getSortie(): moment.Moment {
    return this.sortie;
  }

  public setSortie(date: moment.Moment): AccueillantModel {
    this.sortie = date;
    return this;
  }

  public getIsStagiaire(): boolean {
    return this.isStagiaire;
  }

  public setIsStagiaire(is: boolean): AccueillantModel {
    this.isStagiaire = is;
    return this;
  }

  public getIsActive(): boolean {
    return this.isActive;
  }

  public setIsActive(is: boolean): AccueillantModel {
    this.isActive = is;
    return this;
  }

  public getUser(): UserModel {
    return this.user;
  }

  public setUser(user: UserModel): AccueillantModel {
    this.user = user;
    return this;
  }

  public deserialize(data: any): AccueillantModel {
    for (const property in data) {
      if (this.hasOwnProperty(property)) {
        if (property === 'entree' || property === 'sortie') {
          if (data[property] !== null) {
            this[property] = moment(data[property]);
          } else {
              this[property] = null;
          }
        } else {
          if (property === 'user' && data.user !== null) {
            this.user = new UserModel().deserialize(data.user);
          } else {
            this[property] = data[property];
          }
        }
      }
    }

    if (data.hasOwnProperty('id')) {
      this.id = data.id;
    }
    return this;
  }

}
