import { BenevoleModel } from './../../../../../shared/models/benevole-model';
import { BenevoleService } from './../../services/benevole.service';
import { Router } from '@angular/router';
import { Component, Input, OnInit } from '@angular/core';
import { Observable, of } from 'rxjs';
import { UserModel } from './../../../../../shared/models/user-model';
import { UserService } from '../../../user/services/user.service';
import { DataSource } from '@angular/cdk/collections';
import { FormGroup, FormBuilder, FormControl, AbstractControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged, map, take } from 'rxjs/operators';
import { TypePosteModel } from './../../../../../shared/models/type-poste-model';

@Component({
  selector: 'app-benevole-panel',
  templateUrl: './benevole-panel.component.html',
  styleUrls: ['./benevole-panel.component.scss']
})
export class BenevolePanelComponent implements OnInit {

  public user: Observable<UserModel>;

  @Input() public set benevoles(benevoleList: BenevoleModel[])  {
    // Filter Types Postes
    const typesPosteList: TypePosteModel[] = [];
    benevoleList.map((benevole: BenevoleModel) => {
      return benevole.getTypesPoste();
    }).forEach((typesPoste: TypePosteModel[]) => {
      typesPoste.forEach((typePoste: TypePosteModel) => {
        typesPosteList.push(typePoste);
      });
    });
    // Remove duplicate
    typesPosteList.forEach((typePoste: any) => {
      const model: TypePosteModel = new TypePosteModel().deserialize(typePoste);
      const index = this.typesPoste.findIndex((obj: TypePosteModel) => obj.getId() === model.getId());
      if (index === -1) {
        this.typesPoste.push(model);
      }
    });
    console.log(`${JSON.stringify(this.typesPoste)}`);
  }

  public searchForm: FormGroup;

  public typesPoste: TypePosteModel[] = [];
  public typesPosteControl: FormControl = new FormControl();

  constructor(
    private userService: UserService,
    private benevoleService: BenevoleService,
    private router: Router,
    private formBuilder: FormBuilder
  ) { }

  ngOnInit(): void {



    this.searchForm = this.formBuilder.group({
      term: [
        ''
      ]
    });

    this.observeTerm();

    this.userService.getUser().then((user: UserModel) => {
      this.user = of(user);
    });
  }

  public goToAdd(): void {
    this.router.navigate(['benevole', 'add']).then((result) => {
      console.log(result ? 'Let me go to add' : 'breaking bad');
    });
  }

  private observeTerm(): void {
    // Observe changes on field
    const results = this.searchForm.controls.term.valueChanges
      .pipe(
        debounceTime(500),
        distinctUntilChanged(),
        map(
          (result: any) => this.fetch(result)
        )
      ).subscribe();
  }

  private fetch(term: string): void {
    if (term.length) {
      this.benevoleService.find(term).subscribe((ids: number[]) => {
        const benevoleIds: number[] = ids;
        if (benevoleIds.length) {
          this.benevoleService.addFilter('keywords', benevoleIds);
        } else {
          this.benevoleService.removeFilter('keywords');
        }
      });
    } else {
      this.benevoleService.removeFilter('keywords');
    }
  }

  public get term(): AbstractControl {
    return this.searchForm.controls.term;
  }

  public clearTerm(): void {
    this.term.setValue('');
    this.benevoleService.removeFilter('keywords');
  }

  public selectedTypePoste(): void {
    if (this.typesPosteControl.value !== undefined) {
      this.benevoleService.addFilter('typePoste', [this.typesPosteControl.value]);
    } else {
      this.benevoleService.removeFilter('typePoste');
    }
  }
}
