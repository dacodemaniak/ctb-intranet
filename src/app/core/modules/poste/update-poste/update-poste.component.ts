import { PosteService } from './../../../../shared/services/poste.service';
import { ModeBenevolatModel } from './../../../../shared/models/mode-benevolat-model';
import { TypePublicModel } from './../../../../shared/models/type-public-model';
import { TrancheAgeModel } from './../../../../shared/models/tranche-age-model';
import { TypePosteModel } from './../../../../shared/models/type-poste-model';
import { PosteParamService } from './../services/poste-param.service';
import { PosteModel } from './../../../../shared/models/poste-model';
import { ActivatedRoute, Router } from '@angular/router';
import { ToolbarTitleService } from './../../../../shared/services/toolbar-title.service';
import { Component, OnInit, AfterViewInit } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';


import { fields } from './../../../../shared/decorators/model-decorators';
import { AddPosteDto } from '../helpers/add-poste-dto';
@Component({
  selector: 'app-update-poste',
  templateUrl: './update-poste.component.html',
  styleUrls: ['./update-poste.component.scss']
})
export class UpdatePosteComponent implements OnInit, AfterViewInit {

  private model: PosteModel;

  public fullLoaded = false;

  public form: FormGroup;

  public typePosteList: TypePosteModel[];
  public trancheAgeList: TrancheAgeModel[];
  public typePublicList: TypePublicModel[];
  public modeBenevolatList: ModeBenevolatModel[];

  public compareMode: ((c1: ModeBenevolatModel, c2: ModeBenevolatModel) => boolean) | null = this.compareById;
  public compareTypePoste: ((c1: TypePosteModel, c2: TypePosteModel) => boolean) | null = this.compareById;

  constructor(
    private toolbarTitleService: ToolbarTitleService,
    private posteParamService: PosteParamService,
    private posteService: PosteService,
    private router: Router,
    private formBuilder: FormBuilder,
    private route: ActivatedRoute
  ) { }

  public get f(): any {
    return this.form.controls;
  }

  ngOnInit(): void {
  }

  ngAfterViewInit(): void {
    this.toolbarTitleService.setTitle('Mise à jour du Poste');

    this.route.data
      .subscribe(
        (data: {poste: PosteModel}) => {
          this.posteParamService.getParams().subscribe((responseList: any[]) => {
            this.model = data.poste;

            // Gather all results
            this.typePosteList = responseList[0].filter((obj: TypePosteModel) => obj.isIsActive());
            this.trancheAgeList = responseList[1].filter((obj: TrancheAgeModel) => obj.isIsActive());
            this.typePublicList = responseList[2].filter((obj: TypePublicModel) => obj.isIsActive());
            this.modeBenevolatList = responseList[3].filter((obj: ModeBenevolatModel) => obj.isIsActive());

            this.form = this.formBuilder.group({});

            fields.forEach((control: FormControl, name: string) => {
              if (name.startsWith('PosteModel')) {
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

            this.toggleTypePermis();

          });
      });
  }

  public isTrancheSelected(tranche: TrancheAgeModel): boolean {
    return this.model.getTranches().findIndex((trancheAge: TrancheAgeModel) => {
      const obj: TrancheAgeModel = new TrancheAgeModel().deserialize(trancheAge);
      return obj.getId() === tranche.getId();
    }) !== -1;
  }

  public isTypePublicSelected(typePublic: TypePublicModel): boolean {
    return this.model.getTypesPublic().findIndex((objType: TypePublicModel) => {
      const obj: TypePublicModel = new TypePublicModel().deserialize(objType);
      return obj.getId() === typePublic.getId();
    }) !== -1;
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

  public validate(): void {
    const dto: AddPosteDto = new AddPosteDto(this.form)
    .addPoste()
    .addType()
    .addMode()
    .addTranchesAge()
    .addTypePublic();
    this.posteService.update(dto).subscribe(() => {
      this.router.navigate(['/', 'poste', 'list']);
    });
  }

  private compareById(m1: any, m2: any): boolean {
    return m1 && m2 && m1.id === m2.id;
  }
}
