import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { AssociationModel } from './../../../../../shared/models/association-model';
import { ModeBenevolatModel } from './../../../../../shared/models/mode-benevolat-model';
import { TypePosteModel } from './../../../../../shared/models/type-poste-model';
import { PosteInterface } from '../../models/poste-interface';
import { FormControl } from '@angular/forms';
import { PosteService } from './../../../../../shared/services/poste.service';
import { PosteModel } from 'src/app/shared/models/poste-model';

@Component({
  selector: 'app-poste-panel',
  templateUrl: './poste-panel.component.html',
  styleUrls: ['./poste-panel.component.scss']
})
export class PostePanelComponent implements OnInit {
  private _postes: PosteInterface[];
  public associations: AssociationModel[] = [];
  public typesPoste: TypePosteModel[] = [];
  public modesBenevolat: ModeBenevolatModel[] = [];

  public compareAssociation: ((a1: AssociationModel) => boolean) | null = this.compareAssociationById;
  public compareTypePoste: ((p1: TypePosteModel) => boolean) | null = this.compareTypePosteById;
  public compareMode: ((m1: ModeBenevolatModel) => boolean) | null = this.compareModeById;

  @Input() public set postes(postes: PosteInterface[]) {
    if (postes) {
      postes.forEach((poste: PosteInterface) => {
        this._associationPush(poste.association);
        this._typePostePush(poste.typePoste);
        this._modeBenevolatPush(poste.modeBenevolat);
      });
    }
  };

  private _filterSelection: Map<string, any> = new Map<string, any>();
  private static _activeFilters: Map<string, any> = new Map<string, any>();

  @Output() public filterSelection: EventEmitter<Map<string, any>> = new EventEmitter<Map<string, any>>();

  public showDisabled: boolean = false;
  @Output() public changeShowStatus: EventEmitter<any> = new EventEmitter<any>();

  
  public associationsControl: FormControl = new FormControl();
  
  public typesPosteControl: FormControl = new FormControl();
  
  public modesBenevolatControl: FormControl = new FormControl();

  private static service: PosteService;

  constructor(
    private posteService: PosteService
  ) { 
    PostePanelComponent.service = posteService;
  }

  ngOnInit(): void {
    this.posteService.filtering$
      .subscribe((filters: Map<string, any>) => {
        PostePanelComponent._activeFilters = filters;
        this._filterSelection = filters;
        this.filterSelection.emit(this._filterSelection);
      })
  }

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
      this.posteService.addFilter('typePoste', this.typesPosteControl.value);
    } else {
      this._filterSelection.delete('typePoste');
      this.posteService.removeFilter('typePoste');
    }

    this.filterSelection.emit(this._filterSelection);
  }
  
  public selectedAssociation() {
    console.log('Manage association filter', this.associationsControl.value);
    if (this.associationsControl.value !== undefined) {
      this._filterSelection.set('association', this.associationsControl.value);
      this.posteService.addFilter('association', this.associationsControl.value);
    } else {
      console.log('Association filter removing');
      this._filterSelection.delete('association');
      this.posteService.removeFilter('association');
    }

    this.filterSelection.emit(this._filterSelection);
  }

  public selectedModeBenevolat() {
    if (this.modesBenevolatControl.value !== undefined) {
      this._filterSelection.set('modeBenevolat', this.modesBenevolatControl.value);
      this.posteService.addFilter('modeBenevolat', this.modesBenevolatControl.value);
    } else {
      this._filterSelection.delete('modeBenevolat');
      this.posteService.removeFilter('modeBenevolat');
    }

    this.filterSelection.emit(this._filterSelection);
  }

  private _associationPush(association: AssociationModel): void {
    if (this.associations.findIndex((obj: AssociationModel) => obj.getId() === association.getId()) === -1) {
      this.associations.push(association);
    }
  }

  private _typePostePush(typePoste: TypePosteModel): void {
    if (this.typesPoste.findIndex((obj: TypePosteModel) => obj.getCode() === typePoste.getCode()) === -1) {
      this.typesPoste.push(typePoste);
    }
  }

  private _modeBenevolatPush(modeBenevolat: ModeBenevolatModel): void {
    if (this.modesBenevolat.findIndex((obj: ModeBenevolatModel) => obj.getCode() === modeBenevolat.getCode()) === -1) {
      this.modesBenevolat.push(modeBenevolat);
    }
  }

  private compareAssociationById(a1: AssociationModel): boolean {
    if (PostePanelComponent._activeFilters.size) {
      if (PostePanelComponent._activeFilters.has('association')) {
        const association: AssociationModel = PostePanelComponent._activeFilters.get('association');
        return a1.getId() === association.getId();
      }
    }
    return false;
  }

  private compareTypePosteById(p1: TypePosteModel): boolean {
    if (PostePanelComponent._activeFilters.size) {
      if (PostePanelComponent._activeFilters.has('typePoste')) {
        const postes: PosteModel[] = PostePanelComponent._activeFilters.get('typePoste');
        return postes.filter((poste: PosteModel) => poste.getId() === p1.getId()).length > 0;
      }
    }
    return false;
  }

  private compareModeById(m1: TypePosteModel): boolean {
    if (PostePanelComponent._activeFilters.size) {
      if (PostePanelComponent._activeFilters.has('modeBenevolat')) {
        const modes: ModeBenevolatModel[] = PostePanelComponent._activeFilters.get('modeBenevolat');
        return modes.filter((mode: ModeBenevolatModel) => mode.getId() === m1.getId()).length > 0;
      }
    }
    return false;
  }
}
