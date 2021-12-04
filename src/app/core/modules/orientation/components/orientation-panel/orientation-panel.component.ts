import { OrientationModel } from './../../models/orientation-model';
import { OrientationService } from './../../services/orientation.service';
import { AssociationModel } from './../../../../../shared/models/association-model';
import { BenevoleModel } from './../../../../../shared/models/benevole-model';
import { Component, Input, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { AccueillantModel } from 'src/app/shared/models/accueillant-model';

import * as moment from 'moment';
@Component({
  selector: 'app-orientation-panel',
  templateUrl: './orientation-panel.component.html',
  styleUrls: ['./orientation-panel.component.scss']
})
export class OrientationPanelComponent implements OnInit {
  @Input() public set orientations(datas: OrientationModel[]) {
    this.allOrientations = datas;
    this._populate();
  }
  private allOrientations: OrientationModel[];

  public associations: AssociationModel[] = [];
  public associationsControl: FormControl = new FormControl();

  public benevoles: BenevoleModel[] = [];
  public benevolesControl: FormControl = new FormControl();

  public accueillants: AccueillantModel[] = [];
  public accueillantsControl: FormControl = new FormControl();

  public dateForm!: FormGroup;

  constructor(
    private orientationService: OrientationService,
    private formBuilder: FormBuilder
  ) { }

  public get c(): {[key: string]: AbstractControl} {
    return this.dateForm.controls;
  }
  
  ngOnInit(): void {
    this.dateForm = this.formBuilder.group({
      beginDate: [
        '',
        Validators.required
      ],
      endDate: [
        '',
        Validators.required
      ]
    });
  }

  public selectedAssociation(): void {
    if (this.associationsControl.value instanceof AssociationModel) {
      this.orientationService.addFilter('association', this.associationsControl.value);
    } else {
      this.orientationService.removeFilter('association');
    }
  }

  public selectedBenevole(): void {
    if (this.benevolesControl.value instanceof BenevoleModel) {
      this.orientationService.addFilter('benevole', this.benevolesControl.value);
    } else {
      this.orientationService.removeFilter('benevole');
    }
  }

  public selectedAccueillant(): void {
    if (this.accueillantsControl.value instanceof AccueillantModel) {
      this.orientationService.addFilter('accueillant', this.accueillantsControl.value);
    } else {
      this.orientationService.removeFilter('accueillant');
    }
  }


  private _populate(): void {
    this.allOrientations.forEach((attribution: any) => {
      const association: AssociationModel = new AssociationModel().deserialize(attribution.association);
      this._hydrateAssociations(association);
      attribution.orientations.forEach((orientation: any) => {
        const benevole: BenevoleModel = new BenevoleModel().deserialize(orientation.benevole);
        this._hydrateBenevoles(benevole);
      });
    });
  }

  private _hydrateAssociations(association: AssociationModel): void {
    const index: number = this.associations.findIndex((obj: AssociationModel) => obj.getId() === association.getId());
    if (index === -1) {
      this.associations.push(association);
    }
  }

  private _hydrateBenevoles(benevole: BenevoleModel): void {
    const index: number = this.benevoles.findIndex((obj: BenevoleModel) => obj.getId() === benevole.getId());
    if (index === -1) {
      this.benevoles.push(benevole);
    }

    const accueillant: AccueillantModel = new AccueillantModel().deserialize(benevole.getAccueillant());
    const accIndex: number = this.accueillants.findIndex((obj: AccueillantModel) => obj.getId() === accueillant.getId());

    if (accIndex === -1) {
      this.accueillants.push(accueillant);
    }
  }
}
