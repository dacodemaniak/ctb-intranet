import { Model } from './model';

export class Cotisation implements Model<Cotisation> {
  private id: number;

  private annee: number;

  private montant: number;

  public constructor() {
    this.id = 0;
    this.annee = 0;
    this.montant = 0;
  }

  public getId(): number {
    return this.id;
  }

  public getAnnee(): number {
    return this.annee;
  }

  public setAnnee(annee: number): Cotisation {
    this.annee = annee;
    return this;
  }

  public getMontant(): number {
    return this.montant;
  }

  public setMontant(montant: number): Cotisation {
    this.montant = montant;
    return this;
  }

  deserialize(data: any): Cotisation {

    for (const property in data) {
      if (this.hasOwnProperty(property)) {
        this[property] = data[property];
      } else {
        if (property === 'anneeCotisation') {
          this.deserialize(data[property]);
        }
      }
    }

    return this;
  }
}
