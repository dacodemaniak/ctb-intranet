import { KeywordModel } from './../../../../../shared/models/keyword-model';
import { TypePosteModel } from './../../../../../shared/models/type-poste-model';
import { DataSource } from '@angular/cdk/collections';
import { FormGroup, FormBuilder, AbstractControl } from '@angular/forms';
import { FormControl } from '@angular/forms';
import { AssociationService } from './../../../../../shared/services/association.service';
import { AssociationModel } from './../../../../../shared/models/association-model';
import { Domain } from './../../../../../shared/models/domain';
import { UserModel } from './../../../../../shared/models/user-model';
import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../../../user/services/user.service';
import { Observable, of } from 'rxjs';
import { catchError, debounceTime, distinctUntilChanged, map, switchMap, take, tap } from 'rxjs/operators';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'app-association-panel',
  templateUrl: './association-panel.component.html',
  styleUrls: ['./association-panel.component.scss']
})
export class AssociationPanelComponent implements OnInit {
  public user: Observable<UserModel>;
  @Input() public associations: MatTableDataSource<any>;

  public cities: any[];
  public citiesControl: FormControl = new FormControl();

  public domains: Domain[] = [];
  public domainsControl: FormControl = new FormControl();

  public typesPoste: TypePosteModel[] = [];
  public typesPosteControl: FormControl = new FormControl();

  public motscles: KeywordModel[] = [];
  public motsclesControl: FormControl = new FormControl();

  public activeAssociationFilter = false;

  public searchForm: FormGroup;

  constructor(
    private router: Router,
    private userService: UserService,
    private associationService: AssociationService,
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
    // Fetch associations cities
    this.associationService.associationCities()
      .pipe(
        take(1)
      )
      .subscribe((cities: any[]) => {
        this.cities = cities;
      });

    // Fetch affected domains
    this.associationService.associationDomains()
      .pipe(
        take(1)
      )
      .subscribe((domains: any[]) => {
        domains.forEach((domain: any) => {
          this.domains.push(new Domain().deserialize(domain));
        });
      });

    // Fetch affected Types de Poste
    this.associationService.affectedPostes()
      .pipe(
        take(1)
      )
      .subscribe((typesposte: any[]) => {
        typesposte.forEach((typeposte: any) => {
          this.typesPoste.push(new TypePosteModel().deserialize(typeposte));
        });
      });

    // Fetch affected keywords
    this.associationService.affectedKeywords()
      .pipe(
        take(1)
      )
      .subscribe((keywords: any[]) => {
        keywords.forEach((keyword: any) => {
          this.motscles.push(new KeywordModel().deserialize(keyword));
        });
      },
      (error: any) => {
        console.log(`No keywords where found`);
      });
  }

  public changeActiveAssociationFilter(): void {
    this.activeAssociationFilter = !this.activeAssociationFilter;
    this.associationService.notifyActiveStatusChange(this.activeAssociationFilter);
  }

  public termFilter(term: string): void {
    console.log(`Term was updated : ${term}`);
  }

  public goToAdd(): void {
    this.router.navigate(['association', 'add']).then((result) => {
      console.log(result ? 'Let me go to add' : 'breaking bad');
    });
  }

  public goToUpd(id: number): void {
    this.router.navigate(['association', 'update', id]).then((result) => {
      console.log(result ? 'Let me go to update' : 'breaking bad');
    });
  }

  public selectedCities(): void {
    if (this.citiesControl.value.length) {
      this.associationService.addFilter('cities', this.citiesControl.value);
    } else {
      this.associationService.removeFilter('cities');
    }
  }

  public selectedDomain(): void {
    if (this.domainsControl.value !== undefined) {
      this.associationService.addFilter('domain', [this.domainsControl.value]);
    } else {
      this.associationService.removeFilter('domain');
    }
  }

  public selectedTypePoste(): void {
    if (this.typesPosteControl.value !== undefined) {
      this.associationService.addFilter('typePoste', [this.typesPosteControl.value]);
    } else {
      this.associationService.removeFilter('typePoste');
    }
  }

  public selectedKeyword(): void {
    if (this.motsclesControl.value !== undefined) {
      this.associationService.addFilter('keywords', [this.motsclesControl.value]);
    } else {
      this.associationService.removeFilter('keywords');
    }
  }

  public get term(): AbstractControl {
    return this.searchForm.controls.term;
  }

  public clearTerm(): void {
    this.term.setValue('');
    this.associationService.removeFilter('keywords');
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

  public download(): void {
    const ids: number[] = this.associations.data.map((association: any) => association.id);
    this.associationService.download(ids)
      .pipe(
        take(1)
      )
      .subscribe((response: any) => {
        const dataType = response.type;
        const binaryData = [response];
        const downloadLink = document.createElement('a');
        downloadLink.href = window.URL.createObjectURL(
          new Blob(binaryData, {type: dataType})
        );
        downloadLink.setAttribute('download', 'associations');

        document.body.appendChild(downloadLink);

        downloadLink.click();
      });
  }

  private fetch(term: string): void {
    if (term.length) {
      this.associationService.find(term).subscribe((ids: number[]) => {
        const associationIds: number[] = ids;
        if (associationIds.length) {
          this.associationService.addFilter('keywords', associationIds);
        } else {
          this.associationService.removeFilter('keywords');
        }
      });
    } else {
      this.associationService.removeFilter('keywords');
    }
  }
}
