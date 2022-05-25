import { BenevoleParamsService } from './../../../../shared/services/benevole-params.service';
import { CategorieProfessionnelleModel } from './../../../../shared/models/categorie-professionnelle-model';
import { Component, OnInit, OnDestroy, AfterViewInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BenevoleModel } from './../../../../shared/models/benevole-model';

import { ToolbarTitleService } from './../../../../shared/services/toolbar-title.service';
import { TypePosteService } from './../../../../shared/services/type-poste.service';
import { BenevoleService } from '../services/benevole.service';

import { fields } from './../../../../shared/decorators/model-decorators';
import { NiveauEtudeModel } from './../../../../shared/models/niveau-etude-model';
import { PrescripteurModel } from './../../../../shared/models/prescripteur-model';
import { SituationSocialeModel } from './../../../../shared/models/situation-sociale-model';
import { ModeBenevolatModel } from './../../../../shared/models/mode-benevolat-model';
import { PosteModel } from './../../../../shared/models/poste-model';
import { TypePosteModel } from './../../../../shared/models/type-poste-model';
import { Observable } from 'rxjs';
import { BenevoleDto } from '../helpers/benevole-dto';
import { take } from 'rxjs/operators';
import { AccueillantService } from '../../user/services/accueillant.service';
import { AccueillantModel } from './../../../../shared/models/accueillant-model';
import { TrancheAgeModel } from './../../../../shared/models/tranche-age-model';
import { TrancheAgeService } from './../../../../shared/services/tranche-age-service';

import * as moment from 'moment';
@Component({
  selector: 'app-update-benevole',
  templateUrl: './update-benevole.component.html',
  styleUrls: ['./update-benevole.component.scss']
})
export class UpdateBenevoleComponent implements OnInit, AfterViewInit, OnDestroy {

  public fullLoaded = false;

  public form: FormGroup;

  private benevoleSubscriber;

  private model: BenevoleModel;

  public typesPoste: TypePosteModel[];
  public modesBenevolat: ModeBenevolatModel[];

  public situations;
  public niveaux;
  public categories;
  public prescripteurs;
  public accueillants: AccueillantModel[];

  public postes: PosteModel[];

  private selectedPostes: PosteModel[];

  public tranchesAge: TrancheAgeModel[] = [];
  public trancheFromBirthDate: TrancheAgeModel;

  public compareCategorie: ((c1: CategorieProfessionnelleModel, c2: CategorieProfessionnelleModel) => boolean) | null = this.compareByCode;
  public compareNiveau: ((cn1: NiveauEtudeModel, n2: NiveauEtudeModel) => boolean) | null = this.compareByCode;
  public compareSituation: ((s1: SituationSocialeModel, s2: SituationSocialeModel) => boolean) | null = this.compareByCode;
  public comparePrescripteur: ((p1: PrescripteurModel, p2: PrescripteurModel) => boolean) | null = this.compareByCode;
  public compareAccueillant: ((a1: AccueillantModel, a2: AccueillantModel) => boolean) | null = this.compareByCode;

  constructor(
    private formBuilder: FormBuilder,
    private benevoleParamsService: BenevoleParamsService,
    private benevoleService: BenevoleService,
    private accueillantService: AccueillantService,
    private trancheAgeService: TrancheAgeService,
    private router: Router,
    private route: ActivatedRoute,
    private toolbarTitleService: ToolbarTitleService
  ) { }

  public get f(): any {
    return this.form.controls;
  }

  public getAccueillants(): void {
    this.accueillantService.shortList()
    .pipe(
      take(1)
    ).subscribe((accueillants: AccueillantModel[]) => this.accueillants = accueillants);
  }

  public handleBirthDateChange(event: any): void {
    const birthDate: moment.Moment = event.value;

    const today: moment.Moment = moment();

    const benevoleAge: number = today.diff(birthDate, 'year');

    this.trancheFromBirthDate = this.tranchesAge.find((trancheAge: TrancheAgeModel) => {
      return benevoleAge > trancheAge.getTrancheInferieure() && benevoleAge <= trancheAge.getTrancheSuperieure()
    });

    console.log(`About to set : ${JSON.stringify(this.trancheFromBirthDate)} to mat-select`);
    this.f['trancheAge'].setValue(this.trancheFromBirthDate);
  }

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    this.toolbarTitleService.setTitle('Mise à jour des données Bénévole');

    this.route.data
      .subscribe(
        (data: {benevole: BenevoleModel}) => {
          this.model = data.benevole;

          this.benevoleParamsService.getParams().subscribe((responsesList: any[]) => {
            this.getAccueillants();

            // Gets datas
            this.typesPoste = responsesList[0].filter((obj: TypePosteModel) => obj.isIsActive());
            this.modesBenevolat = responsesList[1].filter((obj: ModeBenevolatModel) => obj.isIsActive());
            this.situations = responsesList[2].filter((obj: SituationSocialeModel) => obj.isIsActive());
            this.niveaux = responsesList[3].filter((obj: NiveauEtudeModel) => obj.isIsActive());
            this.categories = responsesList[4].filter((obj: CategorieProfessionnelleModel) => obj.isIsActive());
            this.prescripteurs = responsesList[5].filter((obj: PrescripteurModel) => obj.isIsActive());

            const today: moment.Moment = moment();

            const benevoleAge: number = today.diff(moment(this.model.getDateNaissance()), 'year');

            this.trancheAgeService.all().subscribe((tranchesAge: TrancheAgeModel[]) => {
              this.tranchesAge = tranchesAge.filter((obj: TrancheAgeModel) => obj.isIsActive());
              this.trancheFromBirthDate = this.tranchesAge.find((trancheAge: TrancheAgeModel) => {
                
                return benevoleAge > trancheAge.getTrancheInferieure() && benevoleAge <= trancheAge.getTrancheSuperieure()
              });
              this.f['trancheAge'].setValue(this.trancheFromBirthDate);
            });

            this.form = this.formBuilder.group({});

            fields.forEach((control: FormControl, name: string) => {
              if (name.startsWith('BenevoleModel')) {
                name = name.split('-')[1];
                // Sets the default value from the model
                control.setValue(this.model[name]);
                this.form.addControl(name, control);
              }

              if (name.startsWith('Step2')) {
                name = name.split('-')[1];
                // Sets the default value from the model
                control.setValue(this.model[name]);
                this.form.addControl(name, control);
              }

              if (name.startsWith('Step3')) {
                name = name.split('-')[1];
                // Sets the default value from the model
                control.setValue(this.model[name]);
                this.form.addControl(name, control);
              }

              if (name.startsWith('Step4')) {
                name = name.split('-')[1];
                // Sets the default value from the model
                control.setValue(this.model[name]);
                this.form.addControl(name, control);
              }
            });

            // Add the id
            const idControl: FormControl = new FormControl();
            idControl.setValue(this.model.getId());
            this.form.addControl('id', idControl);

            // Change Permis status
            this.toggleTypePermis();

            // Change experience status
            this.toggleExperience();

            // Activate ZipCode and City
            this.f.codePostal.enable();
            this.f.ville.enable();

            // Remove dateAccueil required status
            this.f.dateAccueil.clearValidators();

            console.log('Datas was loaded');
            this.fullLoaded = true;
          });
        }
      );
  }

  public toggleExperience(): void {
    if (this.f.dejaPratique.value) {
      this.f.experienceBenevolat.enable();
      this.f.experienceBenevolat.setValidators(Validators.required);
    } else {
      this.f.experienceBenevolat.disable();
      this.f.experienceBenevolat.setValue('');
      this.f.experienceBenevolat.clearValidators();
    }
  }

  public receiveCity(cityValue: any): void {
    this.f.codePostal.setValue(cityValue.zipCode);
    this.f.ville.setValue(cityValue.name);
  }

  public toggleTypePermis(): void {
    if (this.f.permisConduire.value) {
      this.f.typePermis.enable();
      this.f.typePermis.setValidators(Validators.required);
    } else {
      this.f.typePermis.disable();
      this.f.typePermis.setValue(0);
      this.f.typePermis.clearValidators();
    }
  }

  public isFormInvalid(): boolean {
    return this.fullLoaded && this.form.invalid;
  }

  public validate(): void {
    const dto: BenevoleDto = new BenevoleDto();
    dto
    .addBenevole(this.form)
    .addPrescripteur(this.form)
    .addAccueillant(this.form)
    .addCategorie(this.form)
    .addNiveau(this.form)
    .addTrancheAge(this.form)
    .addSituation(this.form)
    .addModes(this.form)
    .addTypesPoste(this.form)
    .setCity(this.form);

    console.log(`Update : ${JSON.stringify(dto.benevole)}`);

    this.benevoleService.update(dto.benevole)
    .pipe(
      take(1)
    )
    .subscribe(() => {
      this.router.navigate(['/', 'benevole', 'list']);
    });
  }

  public isModeSelected(mode: any): boolean {
    return this.model.getModes().findIndex( (obj: any) =>
      obj.code === mode.code
    ) !== -1;
  }

  public isTypeSelected(type: any): boolean {
    return this.model.getTypesPoste().findIndex( (obj: any) =>
      obj.code === type.code
    ) !== -1;
  }

  private compareByCode(m1: any, m2: any): boolean {
    return m1 && m2 && m1.code === m2.code;
  }

  public ngOnDestroy(): void {
  }
}
