import { OrientationModel } from './orientation-model';
import { PrescripteurModel } from './prescripteur-model';
import { TypePosteModel } from './type-poste-model';
import { ModeBenevolatModel } from './mode-benevolat-model';
import { Model } from './model';
import { Field } from './../decorators/model-decorators';
import { CategorieProfessionnelleModel } from './categorie-professionnelle-model';
import { NiveauEtudeModel } from './niveau-etude-model';
import { SituationSocialeModel } from './situation-sociale-model';

import * as moment from 'moment';
import { AccueillantModel } from './accueillant-model';
import { TrancheAgeModel } from './tranche-age-model';
export class BenevoleModel implements Model<BenevoleModel> {

  private id?: number;


  @Field({
    placeholder: 'BenevoleModel',
    validators: [
      'required'
    ]
  })
  private nom: string;


  @Field({
    placeholder: 'BenevoleModel'
  })
  private prenom: string;

  @Field({
    placeholder: 'BenevoleModel'
  })
  private genre: number;

  @Field({
    placeholder: 'BenevoleModel',
    validators: [
      'required'
    ]
  })
  private dateNaissance: Date;

  @Field({
    placeholder: 'BenevoleModel'
  })
  private trancheAge: TrancheAgeModel;

  @Field({
    placeholder: 'BenevoleModel'
  })
  private email: string;

  @Field({
    placeholder: 'BenevoleModel'
  })
  private telephoneFixe: string;

  @Field({
    placeholder: 'BenevoleModel'
  })
  private telephoneMobile: string;

  @Field({
    placeholder: 'BenevoleModel',
    validators: [
      'required'
    ]
  })
  private adresse1: string;

  @Field({
    placeholder: 'BenevoleModel',
    validators: [
      'required'
    ]
  })
  private prescripteur: PrescripteurModel;

  @Field({
    placeholder: 'BenevoleModel',
    validators: [
      'required'
    ]
  })
  private accueillant: AccueillantModel;

  @Field({
    placeholder: 'BenevoleModel'
  })
  private adresse2: string;

  @Field({
    placeholder: 'Step2'
  })
  private permisConduire: boolean;

  @Field({
    placeholder: 'Step2',
    isDisabled: true
  })
  private typePermis: number;

  @Field({
    placeholder: 'Step2'
  })
  private vehiculePersonnel: boolean;

  @Field({
    placeholder: 'Step3'
  })
  private experienceProfessionnelle: string;

  @Field({
    placeholder: 'BenevoleModel',
    validators: [
      'required'
    ]
  })
  private dateAccueil: moment.Moment;

  @Field({
    placeholder: 'Step4'
  })
  private dejaPratique: boolean;

  @Field({
    placeholder: 'Step4',
    isDisabled: true
  })
  private experienceBenevolat: string;

  @Field({
    placeholder: 'BenevoleModel'
  })
  private diffusionFiche: boolean;

  @Field({
    placeholder: 'Step3',
    validators: [
      'required'
    ]
  })
  private situationSociale: SituationSocialeModel;

  @Field({
    placeholder: 'Step3',
    validators: [
      'required'
    ]
  })
  private niveauEtude: NiveauEtudeModel;

  @Field({
    placeholder: 'Step3',
    validators: [
      'required'
    ]
  })
  private categorieProfessionnelle: CategorieProfessionnelleModel;

  @Field({
    placeholder: 'BenevoleModel',
    isDisabled: true
  })
  private codePostal: string;

  @Field({
    placeholder: 'BenevoleModel',
    isDisabled: true
  })
  private ville: string;

  @Field({
    placeholder: 'Step4',
    validators: [
      'required'
    ]
  })
  private modes: ModeBenevolatModel[];

  @Field({
    placeholder: 'Step4',
    validators: [
      'required'
    ]
  })
  private typesPoste: TypePosteModel[];

  private orientations: OrientationModel[];

  public constructor() {
    this.nom = '';
    this.prenom = '';
    this.genre = 0;
    this.dateNaissance = null;
    this.telephoneFixe = '';
    this.telephoneMobile = '';
    this.email = '';
    this.experienceProfessionnelle = '';
    this.adresse1 = '';
    this.adresse2 = '';
    this.codePostal = '';
    this.ville = '';
    this.dateAccueil = moment();
    this.permisConduire = false;
    this.typePermis = 0;
    this.vehiculePersonnel = false;
    this.dejaPratique = false;
    this.experienceBenevolat = '';
    this.diffusionFiche = false;
    this.situationSociale = null;
    this.categorieProfessionnelle = null;
    this.niveauEtude = null;
    this.prescripteur = null;
    this.trancheAge = null;
    this.accueillant = null;
    this.modes = [];
    this.typesPoste = [];
    this.orientations = [];
  }


  public getId(): number {
    return this.id;
  }

  public getNom(): string {
    return this.nom;
  }

  public getPrenom(): string {
    return this.prenom;
  }

  public getGenre(): number {
    return this.genre;
  }

  public getDateNaissance(): Date {
    return this.dateNaissance;
  }

  public getTrancheAge(): TrancheAgeModel {
    return this.trancheAge;
  }
  
  public getTelephoneFixe(): string {
    return this.telephoneFixe;
  }

  public getTelephoneMobile(): string {
    return this.telephoneMobile;
  }

  public getEmail(): string {
    return this.email;
  }

  public getExperienceProfessionnelle(): string {
    return this.experienceProfessionnelle;
  }

  public getAdresse1(): string {
    return this.adresse1;
  }

  public getAdresse2(): string {
    return this.adresse2;
  }

  public getCodePostal(): string {
    return this.codePostal;
  }

  public setCodePostal(codePostal: string): BenevoleModel {
    this.codePostal = codePostal;
    return this;
  }

  public getVille(): string {
    return this.ville;
  }

  public setVille(ville: string): BenevoleModel {
    this.ville = ville;
    return this;
  }

  public getDateAccueil(): moment.Moment {
    return this.dateAccueil;
  }

  public getPermisConduire(): boolean {
    return this.permisConduire;
  }

  public getTypePermis(): number {
    return this.typePermis;
  }

  public getVehiculePersonnel(): boolean {
    return this.vehiculePersonnel;
  }

  public getDejaPratique(): boolean {
    return this.dejaPratique;
  }

  public getExperienceBenevolat(): string {
    return this.experienceBenevolat;
  }


  public getModes(): ModeBenevolatModel[] {
    return this.modes;
  }

  public getTypesPoste(): TypePosteModel[] {
    return this.typesPoste;
  }

  public getSituationSociale(): SituationSocialeModel {
    return this.situationSociale;
  }

  public getNiveauEtude(): NiveauEtudeModel {
    return this.niveauEtude;
  }

  public getCategorieProfessionnelle(): CategorieProfessionnelleModel {
    return this.categorieProfessionnelle;
  }

  public getPrescripteur(): PrescripteurModel {
    return this.prescripteur;
  }

  public getAccueillant(): AccueillantModel {
    return this.accueillant;
  }

  public getOrientations(): OrientationModel[] {
    return this.orientations;
  }

  public deserialize(data: any): BenevoleModel {
    for (const property in data) {
      if (this.hasOwnProperty(property)) {
        this[property] = data[property];
      } else {
        if (property === 'categorieProfessionnelle') {
          this.categorieProfessionnelle = new CategorieProfessionnelleModel().deserialize(data[property]);
        } else if (property === 'situationSociale') {
          this.situationSociale = new SituationSocialeModel().deserialize(data[property]);
        } else if (property === 'niveauEtude') {
          this.niveauEtude = new NiveauEtudeModel().deserialize(data[property]);
        } else if (property === 'modes') {
          data[property].forEach((mode: any) => {
            this.modes.push(new ModeBenevolatModel().deserialize(mode));
          });
        } else if (property === 'typesPoste') {
          data[property].forEach((type: any) => {
            this.typesPoste.push(new TypePosteModel().deserialize(type));
          });
        } else if (property === 'orientations') {
          data[property].forEach((orientation: any) => {
            this.orientations.push(new OrientationModel().deserialize(orientation));
          });
        }
      }
    }

    if (data.hasOwnProperty('id')) {
      this.id = data.id;
    }
    return this;
  }


}
