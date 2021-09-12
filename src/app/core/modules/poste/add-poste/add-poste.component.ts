import { ToolbarTitleService } from './../../../../shared/services/toolbar-title.service';
import { ModeBenevolatModel } from './../../../../shared/models/mode-benevolat-model';
import { ModeBenevolatService } from './../../../../shared/services/mode-benevolat.service';
import { AddPosteDto } from './../helpers/add-poste-dto';
import { TypePublicService } from './../../../../shared/services/type-public.service';
import { TypePublicModel } from './../../../../shared/models/type-public-model';
import { TrancheAgeModel } from './../../../../shared/models/tranche-age-model';
import { TrancheAgeService } from './../../../../shared/services/tranche-age-service';
import { TypePosteService } from './../../../../shared/services/type-poste.service';
import { TypePosteModel } from './../../../../shared/models/type-poste-model';
import { PosteModel } from './../../../../shared/models/poste-model';
import { PosteService } from './../../../../shared/services/poste.service';
import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, AbstractControl, Validators } from '@angular/forms';
import { fields } from './../../../../shared/decorators/model-decorators';
import { Observable } from 'rxjs';
import { AssociationModel } from './../../../../shared/models/association-model';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-add-poste',
  templateUrl: './add-poste.component.html',
  styleUrls: ['./add-poste.component.scss']
})
export class AddPosteComponent implements OnInit {
  public posteForm: FormGroup;
  public typesPoste: TypePosteModel[];
  public tranchesAge: TrancheAgeModel[];
  public typesPublic: TypePublicModel[];
  public modeBenevolat: ModeBenevolatModel[];
  public associationModel: AssociationModel;

  private model: PosteModel;

  constructor(
    private formBuilder: FormBuilder,
    private typePosteService: TypePosteService,
    private trancheAgeService: TrancheAgeService,
    private typePublicService: TypePublicService,
    private modeBenevolatService: ModeBenevolatService,
    private posteService: PosteService,
    private route: ActivatedRoute,
    private router: Router,
    private toolbarTitleService: ToolbarTitleService
  ) { }

  public get c(): any {
    return this.posteForm.controls;
  }

  ngOnInit(): void {
    this.toolbarTitleService.setTitle('Fiche de poste');

    this.posteForm = this.formBuilder.group({});

    this.model = new PosteModel();

    this.typePosteService.all().subscribe((typesPostes: TypePosteModel[]) => {
      this.typesPoste = typesPostes.filter((obj: TypePosteModel) => obj.isIsActive());
    });

    this.trancheAgeService.all().subscribe((tranchesAge: TrancheAgeModel[]) => {
      this.tranchesAge = tranchesAge.filter((obj: TrancheAgeModel) => obj.isIsActive());
    });

    this.typePublicService.all().subscribe((typesPublic: TypePublicModel[]) => {
      this.typesPublic = typesPublic.filter((obj: TypePublicModel) => obj.isIsActive());
    });

    this.modeBenevolatService.all().subscribe((modeBenevolat: ModeBenevolatModel[]) => {
      this.modeBenevolat = modeBenevolat.filter((obj: ModeBenevolatModel) => obj.isIsActive());
    });

    fields.forEach((control: FormControl, name: string) => {
      if (name.startsWith('PosteModel')) {
        name = name.split('-')[1];
        // Sets the default value from the model
        control.setValue(this.model[name]);
        this.posteForm.addControl(name, control);
      }
    });

    this.route.data
      .subscribe((data: { association: AssociationModel}) => {
        this.associationModel = data.association;
      });
  }

  public validate(): void {
    const dto: AddPosteDto = new AddPosteDto(this.posteForm)
      .addPoste()
      .addAssociation(this.associationModel)
      .addType()
      .addMode()
      .addTranchesAge()
      .addTypePublic();
    this.posteService.save(dto).subscribe(() => {
      this.router.navigate(['/', 'poste', 'list', this.associationModel.getId()]);
    });
  }

  public toggleTypePermis(): void {
    if (this.c.permisConduire.value) {
      this.c.typePermis.enable();
      this.c.typePermis.setValidators(Validators.required);
    } else {
      this.c.typePermis.disable();
      this.c.typePermis.setValue(0);
      this.c.typePermis.clearValidators();
    }
  }

}
