import { TypePosteModel } from './../../../../shared/models/type-poste-model';
import { ModeBenevolatModel } from './../../../../shared/models/mode-benevolat-model';
import { GeoService } from './../../../../shared/services/geo.service';
import { HttpClient } from '@angular/common/http';
import { AdresseModel } from './../../../../shared/models/adresse-model';
import { TrancheAgeModel } from './../../../../shared/models/tranche-age-model';
import { BenevoleModel } from '../../../../shared/models/benevole-model';
import { PosteModel } from '../../../../shared/models/poste-model';
import { PostePertinenceInterface } from './interfaces/poste-pertinence-interface';
import * as moment from 'moment';
import { Inject } from '@angular/core';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs/operators';

export class PostePertinence implements PostePertinenceInterface {

  public poste: PosteModel;
  public benevole: BenevoleModel;

  public identity: number; // Based on sexe, âge

  public proximite: number; // Poor evaluation on zipCode and City

  public mobility: number; // Ratio on Permis properties

  public experience: number; // Ratio based on dejaPratique

  public modeBenevolat: number; // Based on modeBenevolat

  public typePoste: number;

  public globalPertinence: number;

  private httpClient: HttpClient;

  public constructor(
    poste: PosteModel,
    benevole: BenevoleModel,
    httpClient: HttpClient
  ) {
    this.poste = poste;
    this.benevole = benevole;
    this.httpClient = httpClient;

    this.identity = 0;
    this.proximite = 0;
    this.mobility = 0;
    this.experience = 0;
    this.modeBenevolat = 0;
    this.typePoste = 0;

    this.globalPertinence = 0;

    this.evaluate();
  }

  public evaluate(): void {
    this.proximityPertinence().subscribe((result: number) => {
      this.proximite = result;
      console.log(`Proximity result : ${this.proximite}`);

      this.identity = this.identityPertinence();
      console.log(`Identity result : ${this.identity}`);

      this.mobility = this.mobilityPertinence();
      console.log(`Mobility result : ${this.mobility}`);

      this.experience = this.expericencePertinence();
      console.log(`Experience result : ${this.experience}`);

      this.modeBenevolat = this.modePertinence();
      console.log(`Mode result : ${this.modeBenevolat}`);

      this.typePoste = this.typePostePertinence();
      console.log(`Poste type result : ${this.typePoste}`);

      this.globalPertinence = (this.proximite +
        this.identity + this.mobility + this.experience +
        this.modeBenevolat + this.typePoste) / 6 * 100;

      console.log(`Global pertinence : ${this.globalPertinence}`);
    });
  }

  private identityPertinence(): number {
    const ageBenevole: number = moment().diff(moment(this.benevole.getDateNaissance()), 'year');

    const agePertinence: number = this.poste.getTranches().filter(
      (trancheAge: TrancheAgeModel) => {
        const tranche: TrancheAgeModel = new TrancheAgeModel().deserialize(trancheAge);
        console.log(`Tranche : ${tranche instanceof TrancheAgeModel ? 'ok' : 'ko'}`);
        return tranche.getTrancheInferieure() >= ageBenevole && tranche.getTrancheSuperieure() < ageBenevole
      }
    ).length;

    const sexePertinence: number = (this.poste.getSexe() === this.benevole.getGenre()) ? 1 : 0;

    return (agePertinence + sexePertinence === 0 ) ? 0 : (agePertinence + sexePertinence) / 2;
  }

  private proximityPertinence(): Observable<number> {
    const assoSiege: AdresseModel = this.poste.getAssociation().getAdresses().filter(
      (address: AdresseModel) => address.getIsSiege()
    )[0];

    const assoAddress: any = {
      adresse1: assoSiege.getAdresse1(),
      adresse2: assoSiege.getAdresse2(),
      codePostal: assoSiege.getCodePostal(),
      ville: assoSiege.getVille()
    };

    const benevoleAddress: any = {
      adresse1: this.benevole.getAdresse1(),
      adresse2: this.benevole.getAdresse2(),
      codePostal: this.benevole.getCodePostal(),
      ville: this.benevole.getVille()
    };


    const geoService: GeoService = new GeoService(
      this.httpClient
    );

    geoService.addAddress(assoAddress);
    geoService.addAddress(benevoleAddress);

    return geoService.getDistance()
    .pipe(
      take(1),
      map((results: any[]) => {
        const address1 = results[0];
        const address2 = results[1];

        const coords: any[] = [];

        if (address1.hasOwnProperty('features') && address1.features.length) {
          const features: any = address1.features[0];
          coords.push(features.geometry.coordinates);
        }

        if (address2.hasOwnProperty('features') && address2.features.length) {
          const features: any = address2.features[0];
          coords.push(features.geometry.coordinates);
        }

        if (coords.length === 2) {
          try {
            const distance: number = geoService.distance(coords);
            if (distance === -1) {
              return distance;
            }
            if (distance <= 10) {
              return 1;
            }
            if (distance <= 20) {
              return 0.5;
            }
            if (distance <= 30) {
              return 0.33;
            }
            return 0;
          } catch (error) {
            return 0;
          }
        }
        return 0;
      })
    );
  }

  private mobilityPertinence(): number {
    if (this.poste.isPermisConduire()) {
      if (this.benevole.getPermisConduire()) {
        if (this.poste.getTypePermis() === this.benevole.getTypePermis()) {
          return 1;
        }
        return 0.5;
      }
      return 0;
    }
    return 1;
  }

  private expericencePertinence(): number {
    if (this.poste.isCompetenceProSouhaitee()) {
      if (this.benevole.getExperienceBenevolat() && this.benevole.getExperienceProfessionnelle() !== '') {
        return 1;
      } else {
        if (!this.benevole.getExperienceBenevolat() && this.benevole.getExperienceProfessionnelle() !== '') {
          return 0.5;
        }
      }

      return 0;
    }
    return 1;
  }

  private modePertinence(): number {
    const modesPoste: ModeBenevolatModel = this.poste.getMode();
    return this.benevole.getModes().filter(
      (mode: ModeBenevolatModel) => {
        const modeBenevolat: ModeBenevolatModel = new ModeBenevolatModel().deserialize(mode);
        return modeBenevolat.getId() === modesPoste.getId()
    }
    ).length ? 1 : 0;
  }

  private typePostePertinence(): number {
    const typePoste: TypePosteModel = this.poste.getType();

    return this.benevole.getTypesPoste().filter(
      (type: TypePosteModel) => {
        const typePoste: TypePosteModel = new TypePosteModel().deserialize(type);
        return typePoste.getId() === typePoste.getId();
      }
    ).length ? 1 : 0;
  }
}
