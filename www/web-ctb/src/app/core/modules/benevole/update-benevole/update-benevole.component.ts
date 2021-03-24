import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BenevoleModel } from './../../../../shared/models/benevole-model';
import { ModeBenevolatService } from 'src/app/shared/services/mode-benevolat.service';
import { ToolbarTitleService } from 'src/app/shared/services/toolbar-title.service';
import { TypePosteService } from 'src/app/shared/services/type-poste.service';
import { BenevoleService } from '../services/benevole.service';
import { CategorieProfessionnelleService } from '../services/categorie-professionnelle.service';
import { NiveauEtudeService } from '../services/niveau-etude.service';
import { PrescripteurService } from '../services/prescripteur.service';
import { SituationSocialeService } from '../services/situation-sociale.service';

import { fields } from './../../../../shared/decorators/model-decorators';

@Component({
  selector: 'app-update-benevole',
  templateUrl: './update-benevole.component.html',
  styleUrls: ['./update-benevole.component.scss']
})
export class UpdateBenevoleComponent implements OnInit {

  public identityForm: FormGroup;
  public vehicleForm: FormGroup;
  public situationForm: FormGroup;
  public typePosteForm: FormGroup;

  private benevoleSubscriber;

  private model: BenevoleModel;

  constructor(
    private formBuilder: FormBuilder,
    private categorieService: CategorieProfessionnelleService,
    private situationService: SituationSocialeService,
    private niveauService: NiveauEtudeService,
    private typePosteService: TypePosteService,
    private modeBenevolatService: ModeBenevolatService,
    private prescripteurService: PrescripteurService,
    private benevoleService: BenevoleService,
    private router: Router,
    private route: ActivatedRoute,
    private toolbarTitleService: ToolbarTitleService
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

  ngOnInit(): void {
    this.toolbarTitleService.setTitle('Mise à jour des données Bénévole');

    this.route.data
      .subscribe(
        (data: {benevole: BenevoleModel}) => {
          this.model = data.benevole;

          this.identityForm = this.formBuilder.group({});
          this.vehicleForm = this.formBuilder.group({});
          this.situationForm = this.formBuilder.group({});
          this.typePosteForm = this.formBuilder.group({});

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
      );
  }

}
