import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { AssociationModel } from './../../../../../shared/models/association-model';
import { ModeBenevolatModel } from './../../../../../shared/models/mode-benevolat-model';
import { TypePosteModel } from './../../../../../shared/models/type-poste-model';
import { PosteInterface } from '../../models/poste-interface';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-poste-panel',
  templateUrl: './poste-panel.component.html',
  styleUrls: ['./poste-panel.component.scss']
})
export class PostePanelComponent implements OnInit {
  private _postes: PosteInterface[];
  @Input() public set postes(postes: PosteInterface[]) {
    const associations: Set<AssociationModel> = new Set<AssociationModel>();
    const typesPoste: Set<TypePosteModel> = new Set<TypePosteModel>();
    const modesBenevolat: Set<ModeBenevolatModel> = new Set<ModeBenevolatModel>();
    if (postes) {
      postes.forEach((poste: PosteInterface) => {
        associations.add(poste.association);
        typesPoste.add(poste.typePoste);
        modesBenevolat.add(poste.modeBenevolat);
      });

      this.associations = [... associations];
      this.typesPoste = [... typesPoste];
      this.modesBenevolat = [... modesBenevolat];
    }
  };

  private _filterSelection: Map<string, any> = new Map<string, any>();
  @Output() public filterSelection: EventEmitter<Map<string, any>> = new EventEmitter<Map<string, any>>();

  public showDisabled: boolean = false;
  @Output() public changeShowStatus: EventEmitter<any> = new EventEmitter<any>();

  public associations: AssociationModel[];
  public associationsControl: FormControl = new FormControl();
  public typesPoste: TypePosteModel[];
  public typesPosteControl: FormControl = new FormControl();
  public modesBenevolat: ModeBenevolatModel[];
  public modesBenevolatControl: FormControl = new FormControl();

  constructor() { }

  ngOnInit(): void {}

  public changeStatus(): void {
    const state: any = {
      filters: this._filterSelection,
      show: this.showDisabled
    }
    this.changeShowStatus.emit(state);
  }

  public selectedTypePoste() {
    if (this.typesPosteControl.value !== undefined) {
      this._filterSelection.set('typePoste', this.typesPosteControl.value);
    } else {
      this._filterSelection.delete('typePoste');
    }

    this.filterSelection.emit(this._filterSelection);
  }
  
  public selectedAssociation() {
    if (this.associationsControl.value !== undefined) {
      this._filterSelection.set('association', this.associationsControl.value);
    } else {
      this._filterSelection.delete('association');
    }

    this.filterSelection.emit(this._filterSelection);
  }

  public selectedModeBenevolat() {
    if (this.modesBenevolatControl.value !== undefined) {
      this._filterSelection.set('modeBenevolat', this.modesBenevolatControl.value);
    } else {
      this._filterSelection.delete('modeBenevolat');
    }

    this.filterSelection.emit(this._filterSelection);
  }
}
