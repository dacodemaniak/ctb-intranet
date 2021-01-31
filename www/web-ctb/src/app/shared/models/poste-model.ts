import { AssociationModel } from "./association-model";
import { Model } from "./model";

export class PosteModel implements Model<PosteModel> {

  private id?: number;
  private description: string;
  private contactPublic: boolean;
  private sexe: number;
  private competenceProSouhaitee: boolean;
  private permisConduire: boolean;
  private typePermis: number;
  private nbPoste: number;
  private formationAssuree: boolean;
  private vehiculePersonnel: boolean;
  private fraisRembourses: boolean;
  private planning: string;
  private accesTransport: string;

  private association: AssociationModel;

  /**
   * Modes de bénévolats
   * @todo Move any to ModeBenevolatModel
   */
  private modes: any[];

  /**
   * Type de poste
   * @todo Move any to TypePosteModel
   */
  private type: any;

  /**
   * Tranches d'âge
   * @todo Move any to TrancheAgeModel
   */
  private tranches: any[];

  /**
   * Types de publics
   * @todo Move any to TypePublicModel
   */
  private publics: any[];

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



  deserialize(data: any): PosteModel {
    throw new Error("Method not implemented.");
  }
}
