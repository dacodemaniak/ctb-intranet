import { AccueillantService } from './../../user/services/accueillant.service';
import { ToolbarTitleService } from './../../../../shared/services/toolbar-title.service';
import { Router } from '@angular/router';
import { BenevoleDto } from './../helpers/benevole-dto';
import { PrescripteurModel } from './../../../../shared/models/prescripteur-model';
import { ModeBenevolatService } from './../../../../shared/services/mode-benevolat.service';
import { TypePosteModel } from './../../../../shared/models/type-poste-model';
import { NiveauEtudeService } from './../services/niveau-etude.service';
import { SituationSocialeService } from './../services/situation-sociale.service';
import { CategorieProfessionnelleService } from './../services/categorie-professionnelle.service';
import { SituationSocialeModel } from './../../../../shared/models/situation-sociale-model';
import { NiveauEtudeModel } from './../../../../shared/models/niveau-etude-model';
import { CategorieProfessionnelleModel } from './../../../../shared/models/categorie-professionnelle-model';
import { Model } from './../../../../shared/models/model';
import { BenevoleModel } from './../../../../shared/models/benevole-model';
import { Component, EventEmitter, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { fields } from './../../../../shared/decorators/model-decorators';
import { TypePosteService } from './../../../../shared/services/type-poste.service';
import { ModeBenevolatModel } from './../../../../shared/models/mode-benevolat-model';
import { PrescripteurService } from './../services/prescripteur.service';
import { BenevoleService } from './../services/benevole.service';
import { PosteModel } from './../../../../shared/models/poste-model';
import { filter, map, take } from 'rxjs/operators';
import { AccueillantModel } from './../../../../shared/models/accueillant-model';
import { PosteService } from './../../../../shared/services/poste.service';
import { StepperSelectionEvent } from '@angular/cdk/stepper';
import { MatRadioChange } from '@angular/material/radio';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';
import { MatSelectionListChange } from '@angular/material/list';
import { Observable } from 'rxjs';
import { TrancheAgeModel } from './../../../../shared/models/tranche-age-model';
import { TrancheAgeService } from './../../../../shared/services/tranche-age-service';
import { MatDatepickerInputEvent } from '@angular/material/datepicker';

import * as moment from 'moment';
@Component({
  selector: 'app-add-benevole',
  templateUrl: './add-benevole.component.html',
  styleUrls: ['./add-benevole.component.scss']
})
export class AddBenevoleComponent implements OnInit {

  public identityForm: FormGroup;
  public vehicleForm: FormGroup;
  public situationForm: FormGroup;
  public typePosteForm: FormGroup;

  private model: BenevoleModel;
  private cityValue: any;

  public typesPoste: TypePosteModel[];
  public modesBenevolat: ModeBenevolatModel[];
  public tranchesAge: TrancheAgeModel[] = [];
  public trancheFromBirthDate: TrancheAgeModel;

  public allPostes: PosteModel[];

  public postes: PosteModel[];

  public accueillants: AccueillantModel[];

  private selectedPostes: PosteModel[];

  public prescripteurs: PrescripteurModel[] = [];

  public compareCategorie: ((c1: CategorieProfessionnelleModel, c2: CategorieProfessionnelleModel) => boolean) | null = this.compareByCode;
  public compareNiveau: ((cn1: NiveauEtudeModel, n2: NiveauEtudeModel) => boolean) | null = this.compareByCode;
  public compareSituation: ((s1: SituationSocialeModel, s2: SituationSocialeModel) => boolean) | null = this.compareByCode;
  public comparePrescripteur: ((p1: PrescripteurModel, p2: PrescripteurModel) => boolean) | null = this.compareByCode;
  public compareAccueillant: ((a1: AccueillantModel, a2: AccueillantModel) => boolean) | null = this.compareByCode;
  public compareAge: ((a1: TrancheAgeModel, a2: TrancheAgeModel) => boolean) | null = this.compareByTrancheAge;

  constructor(
    private formBuilder: FormBuilder,
    private categorieService: CategorieProfessionnelleService,
    private situationService: SituationSocialeService,
    private niveauService: NiveauEtudeService,
    private typePosteService: TypePosteService,
    private trancheAgeService: TrancheAgeService,
    private modeBenevolatService: ModeBenevolatService,
    private prescripteurService: PrescripteurService,
    private accueillantService: AccueillantService,
    private benevoleService: BenevoleService,
    private router: Router,
    private toolbarTitleService: ToolbarTitleService,
    private posteService: PosteService
  ) { }


  public get i(): any {
    return this.identityForm.controls;
  }

  public get v(): any {
    return this.vehicleForm.controls;
  }

  public get t(): any {
    return this.typePosteForm.controls;
  }

  public get nom(): AbstractControl {
    return this.identityForm.controls.nom;
  }

  public get situations(): SituationSocialeModel[] {
    return this.situationService.getAll().filter((obj: SituationSocialeModel) => obj.isIsActive());
  }

  public get niveaux(): NiveauEtudeModel[] {
    return this.niveauService.getAll().filter((obj: NiveauEtudeModel) => obj.isIsActive());
  }

  public get categories(): CategorieProfessionnelleModel[] {
    return this.categorieService.getAll().filter((obj: CategorieProfessionnelleModel) => obj.isIsActive());
  }

  public get obsoletePrescripteurs(): PrescripteurModel[] {
    return this.prescripteurService.getAll().filter((obj: PrescripteurModel) => {
      console.log(`Prescripteur : ${JSON.stringify(obj)}`);
      return obj.isIsActive();
    });
  }

  public getPrescripteurs(): void {
    this.prescripteurService.findAll()
      .pipe(
        take(1)
      )
      .subscribe((prescripteurs: PrescripteurModel[]) => {
        this.prescripteurs = prescripteurs.filter((obj: PrescripteurModel) => {
          return obj.isIsActive();
        });
      })
  }

  public getAccueillants(): void {
    this.accueillantService.shortList()
    .pipe(
      take(1)
    ).subscribe((accueillants: AccueillantModel[]) => this.accueillants = accueillants.filter((accueillant: AccueillantModel) => accueillant.getIsActive()));
  }

  public handleBirthDateChange(event: any): void {
    const birthDate: moment.Moment = event.value;

    const today: moment.Moment = moment();

    const benevoleAge: number = today.diff(birthDate, 'year');

    this.trancheFromBirthDate = this.tranchesAge.find((trancheAge: TrancheAgeModel) => {
      return benevoleAge > trancheAge.getTrancheInferieure() && benevoleAge <= trancheAge.getTrancheSuperieure()
    });

    console.log(`About to set : ${JSON.stringify(this.trancheFromBirthDate)} to mat-select`);
    this.i['trancheAge'].setValue(this.trancheFromBirthDate);
  }

  ngOnInit(): void {

    this.toolbarTitleService.setTitle('Créer une fiche Bénévole');

    this.identityForm = this.formBuilder.group({});
    this.vehicleForm = this.formBuilder.group({});
    this.situationForm = this.formBuilder.group({});
    this.typePosteForm = this.formBuilder.group({});

    this.model = new BenevoleModel();

    this.typePosteService.all().subscribe((typesPostes: TypePosteModel[]) => {
      this.typesPoste = typesPostes.filter((obj: TypePosteModel) => obj.isIsActive());
    });

    this.modeBenevolatService.all().subscribe((modeBenevolat: ModeBenevolatModel[]) => {
      this.modesBenevolat = modeBenevolat.filter((obj: ModeBenevolatModel) => obj.isIsActive());
    });

    this.trancheAgeService.all().subscribe((tranchesAge: TrancheAgeModel[]) => {
      this.tranchesAge = tranchesAge.filter((obj: TrancheAgeModel) => obj.isIsActive())
    });

    this.getAccueillants();

    this.getPrescripteurs();

    fields.forEach((control: FormControl, name: string) => {
      if (name.startsWith('BenevoleModel')) {
        name = name.split('-')[1];
        // Sets the default value from the model
        control.setValue(this.model[name]);
        this.identityForm.addControl(name, control);
      }

      if (name.startsWith('Step2')) {
        name = name.split('-')[1];
        // Sets the default value from the model
        control.setValue(this.model[name]);
        this.vehicleForm.addControl(name, control);
      }

      if (name.startsWith('Step3')) {
        name = name.split('-')[1];
        // Sets the default value from the model
        control.setValue(this.model[name]);
        this.situationForm.addControl(name, control);
      }

      if (name.startsWith('Step4')) {
        name = name.split('-')[1];
        // Sets the default value from the model
        control.setValue(this.model[name]);
        this.typePosteForm.addControl(name, control);
      }
    });

    // Add city search component
    const searchForm = this.formBuilder.group({
      zipOrName: [
        '',
        Validators.compose([
          Validators.required,
          Validators.minLength(2)
        ])
      ],
      zipCode: [
        {value: '', disabled: true},
      ],
      name: [
        {value: '', disabled: true},
      ]
    });
    this.identityForm.addControl('searchForm', searchForm);
  }

  public toggleExperience(): void {
    if (this.t.dejaPratique.value) {
      this.t.experienceBenevolat.enable();
      this.t.experienceBenevolat.setValidators(Validators.required);
    } else {
      this.t.experienceBenevolat.disable();
      this.t.experienceBenevolat.setValue('');
      this.t.experienceBenevolat.clearValidators();
    }
  }

  public receiveCity(cityValue: any): void {
    this.identityForm.controls.codePostal.setValue(cityValue.zipCode);
    this.identityForm.controls.ville.setValue(cityValue.name);
  }

  public receivePostes(selectedPostes: PosteModel[]): void {
    this.selectedPostes = selectedPostes;
  }

  public toggleTypePermis(): void {
    if (this.v.permisConduire.value) {
      this.v.typePermis.enable();
      this.v.typePermis.setValidators(Validators.required);

    } else {
      this.v.typePermis.disable();
      this.v.typePermis.setValue(0);
      this.v.typePermis.clearValidators();
    }
  }

  public typePermisChange(event: MatRadioChange): void {}

  public toggleVehiculePerso(event: MatSlideToggleChange): void {}

  public typesChange(event: MatSelectionListChange): void {
    if (this.typePosteForm.controls.typesPoste.value.length) {
      this.posteService.addFilter('typesPoste', this.typePosteForm.controls.typesPoste.value)
    } else {
      this.posteService.removeFilter('typesPoste');
    }
  }

  public modesChange(event: MatSelectionListChange): void {
    if (this.typePosteForm.controls.modes.value.length) {
      this.posteService.addFilter('modes', this.typePosteForm.controls.modes.value);
    } else {
      this.posteService.removeFilter('modes');
    }
  }

  public validate(): void {
    const dto: BenevoleDto = new BenevoleDto();
    dto
      .addBenevole(this.identityForm)
      .addBenevole(this.vehicleForm)
      .addPrescripteur(this.identityForm)
      .addAccueillant(this.identityForm)
      .addCategorie(this.situationForm)
      .addNiveau(this.situationForm)
      .addTrancheAge(this.identityForm)
      .addSituation(this.situationForm)
      .addModes(this.typePosteForm)
      .addTypesPoste(this.typePosteForm)
      .setCity(this.identityForm)
      .setAffectations(this.selectedPostes);

    this.benevoleService.add(dto.benevole)
      .pipe(
        take(1)
      )
      .subscribe(() => {
        this.router.navigate(['/', 'benevole', 'list']);
      });
  }

  public stepChange(event: StepperSelectionEvent): void {}

  private compareByCode(m1: any, m2: any): boolean {
    return m1 && m2 && m1.getCode() === m2.getCode();
  }

  private compareByTrancheAge(a1: TrancheAgeModel) {
    return a1 && this.trancheFromBirthDate && a1.getCode() === this.trancheFromBirthDate.getCode();
  }
}
