import { TrancheAgeModel } from './tranche-age-model';
import { TypePublicModel } from './type-public-model';
import { ModeBenevolatModel } from './mode-benevolat-model';
import { TypePosteModel } from './type-poste-model';
import { AssociationModel } from "./association-model";
import { Model } from "./model";
import { Field } from './../decorators/model-decorators';

export class PosteModel implements Model<PosteModel> {

  private id?: number;
  @Field({
    placeholder: 'PosteModel',
    validators: [
      'required'
    ]
  })
  private description: string;

  @Field({
    placeholder: 'PosteModel'
  })
  private contactPublic: boolean;

  @Field({
    placeholder: 'PosteModel'
  })
  private sexe: number;

  @Field({
    placeholder: 'PosteModel'
  })
  private competenceProSouhaitee: boolean;

  @Field({
    placeholder: 'PosteModel'
  })
  private permisConduire: boolean;

  @Field({
    placeholder: 'PosteModel',
    isDisabled: true
  })
  private typePermis: number;

  @Field({
    placeholder: 'PosteModel'
  })
  private nbPoste: number;

  @Field({
    placeholder: 'PosteModel'
  })
  private formationAssuree: boolean;

  @Field({
    placeholder: 'PosteModel'
  })
  private vehiculePersonnel: boolean;

  @Field({
    placeholder: 'PosteModel'
  })
  private fraisRembourses: boolean;

  @Field({
    placeholder: 'PosteModel'
  })
  private planning: string;

  @Field({
    placeholder: 'PosteModel'
  })
  private accesTransport: string;

  private association: AssociationModel;

  /**
   * Modes de bénévolats
   * @todo Move any to ModeBenevolatModel
   */
  @Field({
    placeholder: 'PosteModel',
    validators: [
      'required'
    ]
  })
  private mode: ModeBenevolatModel;

  /**
   * Type de poste
   * @todo Move any to TypePosteModel
   */
  @Field({
    placeholder: 'PosteModel',
    validators: [
      'required'
    ]
  })
  private type: TypePosteModel;

  /**
   * Tranches d'âge
   * @todo Move any to TrancheAgeModel
   */
  @Field({
    placeholder: 'PosteModel',
    validators: [
      'required'
    ]
  })
  private tranches: TrancheAgeModel[];

  /**
   * Types de publics
   * @todo Move any to TypePublicModel
   */
  @Field({
    placeholder: 'PosteModel',
    validators: [
      'required'
    ]
  })
  private publics: TypePublicModel[];

  private dateCreation: Date;

  private isActive: boolean;

  private isDeletable: boolean;

  public constructor() {
    this.id = 0;
    this.description = '';
    this.contactPublic = false;
    this.sexe = 0; // 0 means All
    this.competenceProSouhaitee = false;
    this.permisConduire = false;
    this.typePermis = 0; // 0 means B
    this.nbPoste = 1;
    this.formationAssuree = false;
    this.vehiculePersonnel = false;
    this.fraisRembourses = false;
    this.planning = '';
    this.accesTransport = '';
    this.dateCreation = new Date();
    this.isActive = true;
    this.publics = [];
    this.tranches = [];
    this.isDeletable = true;
  }

  public getId(): number {
    return this.id;
  }

  public getDescription(): string {
    return this.description;
  }

  public setDescription(description: string): void {
    this.description = description;
  }

  public isContactPublic(): boolean {
    return this.contactPublic;
  }

  public setContactPublic(contactPublic: boolean): void {
    this.contactPublic = contactPublic;
  }

  public getSexe(): number {
    return this.sexe;
  }

  public setSexe(sexe: number): void {
    this.sexe = sexe;
  }

  public isCompetenceProSouhaitee(): boolean {
    return this.competenceProSouhaitee;
  }

  public setCompetenceProSouhaitee(competenceProSouhaitee: boolean): void {
    this.competenceProSouhaitee = competenceProSouhaitee;
  }

  public isPermisConduire(): boolean {
    return this.permisConduire;
  }

  public setPermisConduire(permisConduire: boolean): void {
    this.permisConduire = permisConduire;
  }

  public getTypePermis(): number {
    return this.typePermis;
  }

  public setTypePermis(typePermis: number): void {
    this.typePermis = typePermis;
  }

  public getNbPoste(): number {
    return this.nbPoste;
  }

  public setNbPoste(nbPoste: number): void {
    this.nbPoste = nbPoste;
  }

  public isFormationAssuree(): boolean {
    return this.formationAssuree;
  }

  public setFormationAssuree(formationAssuree: boolean): void {
    this.formationAssuree = formationAssuree;
  }

  public isVehiculePersonnel(): boolean {
    return this.vehiculePersonnel;
  }

  public setVehiculePersonnel(vehiculePersonnel: boolean): void {
    this.vehiculePersonnel = vehiculePersonnel;
  }

  public isFraisRembourses(): boolean {
    return this.fraisRembourses;
  }

  public setFraisRembourses(fraisRembourses: boolean): void {
    this.fraisRembourses = fraisRembourses;
  }

  public getPlanning(): string {
    return this.planning;
  }

  public setPlanning(planning: string): void {
    this.planning = planning;
  }

  public getAccesTransport(): string {
    return this.accesTransport;
  }

  public setAccesTransport(accesTransport: string): void {
    this.accesTransport = accesTransport;
  }

  public getDateCreation(): Date {
    return this.dateCreation;
  }

  public getIsActive(): boolean {
    return this.isActive;
  }

  public getType(): TypePosteModel {
    return this.type;
  }

  public getMode(): ModeBenevolatModel {
    return this.mode;
  }

  public getTranches(): TrancheAgeModel[] {
    return this.tranches;
  }

  public getTypesPublic(): TypePublicModel[] {
    return this.publics;
  }

  public getAssociation(): AssociationModel {
    return this.association;
  }

  public getIsDeletable(): boolean {
    return this.isDeletable;
  }

  public setIsDeletable(isDeletable: boolean): PosteModel {
    this.isDeletable = isDeletable;
    return this;
  }

  deserialize(data: any): PosteModel {

    for (let property in data) {
      if (this.hasOwnProperty(property)) {
        this[property] = data[property];
      }
    }

    if (data.hasOwnProperty('type')) {
      this.type = new TypePosteModel().deserialize(data.type);
    }

    if (data.hasOwnProperty('mode')) {
      this.mode = new ModeBenevolatModel().deserialize(data.mode);
    }

    if (data.hasOwnProperty('association')) {
      this.association = new AssociationModel().deserialize(data.association);
    }

    if (data.hasOwnProperty('publics')) {
      data.publics.forEach((typePublic: TypePublicModel) => {
        this.publics.push(new TypePublicModel().deserialize(typePublic));
      });
    }

    if (data.hasOwnProperty('tranches')) {
      data.tranches.forEach((trancheAge: TrancheAgeModel) => {
        this.tranches.push(new TrancheAgeModel().deserialize(trancheAge));
      });
    }
    return this;
  }
}
