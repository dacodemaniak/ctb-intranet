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
      this.modeBenevolat = this.modePertinence();

      this.typePoste = this.typePostePertinence();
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
