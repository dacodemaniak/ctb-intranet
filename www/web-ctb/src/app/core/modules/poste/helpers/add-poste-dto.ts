import { ModeBenevolatModel } from './../../../../shared/models/mode-benevolat-model';
import { TrancheAgeModel } from './../../../../shared/models/tranche-age-model';
import { FormGroup } from '@angular/forms';
import { AssociationModel } from '../../../../shared/models/association-model';
import { PosteModel } from '../../../../shared/models/poste-model';
import { TypePosteModel } from '../../../../shared/models/type-poste-model';
import { AddPosteInterface } from './interface/add-poste-interface';
import { TypePublicModel } from '../../../../shared/models/type-public-model';
export class AddPosteDto {
  private dto: AddPosteInterface;
  private form: FormGroup;

  public constructor(form: FormGroup) {
    this.dto = {
      poste: null,
      association: null,
      typePoste: null,
      modeBenevolat: null,
      tranchesAge: [],
      typesPublic: []
    };
    this.form = form;
  }

  public get poste(): AddPosteInterface {
    return this.dto;
  }

  public addAssociation(association: AssociationModel): AddPosteDto {
    this.dto.association = association;

    return this;
  }

  public addPoste(): AddPosteDto {
    this.dto.poste = new PosteModel().deserialize(this.form.value);

    return this;
  }

  public addType(): AddPosteDto {
    this.dto.typePoste = new TypePosteModel().deserialize(this.form.controls.type.value);

    return this;
  }

  public addMode(): AddPosteDto {
    this.dto.modeBenevolat = new ModeBenevolatModel().deserialize(this.form.controls.mode.value);
    return this;
  }

  public addTranchesAge(): AddPosteDto {
    this.dto.tranchesAge = [...this.form.controls.tranches.value].map((tranche) => new TrancheAgeModel().deserialize(tranche));

    return this;
  }

  public addTypePublic(): AddPosteDto {
    this.dto.typesPublic = [...this.form.controls.publics.value].map((data) => new TypePublicModel().deserialize(data));

    return this;
  }
}
