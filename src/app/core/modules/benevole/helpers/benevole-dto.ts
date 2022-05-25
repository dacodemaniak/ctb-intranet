import { ModeBenevolatModel } from './../../../../shared/models/mode-benevolat-model';
import { TypePosteModel } from './../../../../shared/models/type-poste-model';
import { NiveauEtudeModel } from './../../../../shared/models/niveau-etude-model';
import { SituationSocialeModel } from './../../../../shared/models/situation-sociale-model';
import { CategorieProfessionnelleModel } from './../../../../shared/models/categorie-professionnelle-model';
import { PrescripteurModel } from '../../../../shared/models/prescripteur-model';
import { BenevoleModel } from './../../../../shared/models/benevole-model';
import { BenevoleDtoInterface } from './interfaces/benevole-dto-interface';
import { FormGroup } from '@angular/forms';
import { PosteModel } from './../../../../shared/models/poste-model';
import { AccueillantModel } from './../../../../shared/models/accueillant-model';
import { TrancheAgeModel } from 'src/app/shared/models/tranche-age-model';
export class BenevoleDto {
  private dto: BenevoleDtoInterface;

  public constructor() {
    this.dto = {
      benevole: new BenevoleModel(),
      prescripteur: new PrescripteurModel(),
      accueillant: new AccueillantModel(),
      categorie: new CategorieProfessionnelleModel(),
      situation: new SituationSocialeModel(),
      niveau: new NiveauEtudeModel(),
      trancheAge: new TrancheAgeModel(),
      typesPoste: [],
      modes: [],
      affectations: []
    };
  }

  public get benevole(): BenevoleDtoInterface {
    return this.dto;
  }

  public addBenevole(form: FormGroup): BenevoleDto {
    this.dto.benevole = this.dto.benevole.deserialize(form.value);
    return this;
  }

  public addPrescripteur(form: FormGroup): BenevoleDto {
    this.dto.prescripteur = this.dto.prescripteur.deserialize(form.controls.prescripteur.value);
    return this;
  }

  public addAccueillant(form: FormGroup): BenevoleDto {
    this.dto.accueillant = this.dto.accueillant.deserialize(form.controls.accueillant.value);
    return this;
  }

  public addCategorie(form: FormGroup): BenevoleDto {
    this.dto.categorie = this.dto.categorie.deserialize(form.controls.categorieProfessionnelle.value);
    return this;
  }

  public addSituation(form: FormGroup): BenevoleDto {
    this.dto.situation = this.dto.situation.deserialize(form.controls.situationSociale.value);
    return this;
  }

  public addNiveau(form: FormGroup): BenevoleDto {
    this.dto.niveau = this.dto.niveau.deserialize(form.controls.niveauEtude.value);
    return this;
  }

  public addTrancheAge(form: FormGroup): BenevoleDto {
    this.dto.trancheAge = this.dto.trancheAge.deserialize(form.controls.trancheAge.value);

    return this;
  }

  public addTypesPoste(form: FormGroup): BenevoleDto {
    form.controls.typesPoste.value.forEach((typePoste: TypePosteModel) => {
      this.dto.typesPoste.push(new TypePosteModel().deserialize(typePoste));
    });
    return this;
  }

  public addModes(form: FormGroup): BenevoleDto {
    form.controls.modes.value.forEach((mode: ModeBenevolatModel) => {
      this.dto.modes.push(new ModeBenevolatModel().deserialize(mode));
    });
    return this;
  }

  public setAffectations(affectations: PosteModel[]): BenevoleDto {
    this.dto.affectations = affectations;
    return this;
  }

  public setCity(form: FormGroup): BenevoleDto {
    const values: any = form.getRawValue();
    this.dto.benevole.setVille(values.ville);
    this.dto.benevole.setCodePostal(values.codePostal);
    return this;
  }
}
