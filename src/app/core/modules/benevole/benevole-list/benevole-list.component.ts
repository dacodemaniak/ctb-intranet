import { RemoveDialogComponent } from './../components/remove-dialog/remove-dialog.component';
import { Router } from '@angular/router';
import { UserService } from './../../user/services/user.service';
import { ToolbarTitleService } from './../../../../shared/services/toolbar-title.service';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { BenevoleModel } from './../../../../shared/models/benevole-model';
import { BenevoleService } from './../services/benevole.service';
import { BenevoleDataSource } from './../helpers/benevole-datasource';

import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { DataSource } from '@angular/cdk/collections';
import { MatSort } from '@angular/material/sort';

import { UserModel } from './../../../../shared/models/user-model';

import { FilterStrategyInterface } from './../helpers/strategies/filter-strategy.interface';
import { StrategyFactory } from './../helpers/strategies/strategy-factory';

import * as moment from 'moment';
import { MatDialog } from '@angular/material/dialog';

interface BenevoleInterface {
  id: number;
  dateAccueil: moment.Moment;
  nom: string;
  prenom: string;
  telephone: string;
  email: string;
}
@Component({
  selector: 'app-benevole-list',
  templateUrl: './benevole-list.component.html',
  styleUrls: ['./benevole-list.component.scss']
})
export class BenevoleListComponent implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild(MatSort) sort: MatSort;
  @ViewChild(MatPaginator) paginator: MatPaginator;

  public dataSource: MatTableDataSource<BenevoleInterface> = new MatTableDataSource();
  public displayedColumns: string[] = [
    'dateAccueil',
    'nom',
    'prenom',
    'email',
    'telephone',
    'action'
  ];

  public loading = true;

  private navigationLinks: Map<string, Array<string>> = new Map();
  public contextualMenu: Map<string, any> = new Map();
  private user: UserModel;
  public benevoleList: BenevoleModel[] = [];

  constructor(
    private userService: UserService,
    private benevoleService: BenevoleService,
    private toolbarTitleService: ToolbarTitleService,
    private router: Router,
    public dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.benevoleService.all()
      .subscribe((results: BenevoleModel[]) => {
        this.benevoleList = results;
        let filteredBenevoles: BenevoleModel[] = [...results];

        this.benevoleService.filters
        .subscribe((filters: Map<string, any[]>) => {
          this.loading = true;
          if (filters.size) {
            filters.forEach((datas: any[], filterType: string) => {
                if (filterType !== 'date') {
                  const filterStrategy: FilterStrategyInterface = StrategyFactory.getStrategy(filterType);

                  filteredBenevoles = filterStrategy.filter(filteredBenevoles, datas);
                }
            });
            if (filters.has('date')) {
              const filterStrategy: FilterStrategyInterface = StrategyFactory.getStrategy('date');
              filteredBenevoles = filterStrategy.filter(filteredBenevoles, filters.get('date'));
            }
            this.setDataSource(filteredBenevoles);
            filteredBenevoles = [... this.benevoleList];
            
          } else {
            this.setDataSource(this.benevoleList);
          }
        });



        // Get connected user
        this.userService.getUser().then((user: UserModel) => {
          this.user = user;

          if (user.getIsAdmin() || user.getIsAccueillant()) {
            this.navigationLinks
              .set('add', ['benevole', 'add']);
            this.contextualMenu
              .set('delete', { label: 'Supprimer', path: ['benevole', 'delete'], isAction: true });
          }
          this.contextualMenu
            .set('update', { label: 'Mettre à jour', path: ['benevole', 'update'] })
            .set('affectation', { label: 'Voir les affectations', path: ['benevole', 'affectation'] });
        });
      });
  }

  ngOnDestroy(): void {
    this.benevoleService.resetFilters();
  }

  ngAfterViewInit(): void {
    this.toolbarTitleService.setTitle('Liste des Bénévoles');
    // Internationalization
    this.paginator._intl.itemsPerPageLabel = 'Elements par page';
    this.paginator._intl.getRangeLabel = (page: number, pageSize: number, length: number) => {
      if (length === 0 && pageSize === 0) {
        return `0 de ${length}`;
      }
      length = Math.max(length, 0);
      const startIndex = page * pageSize;
      const endIndex = startIndex < length ? Math.min(startIndex + pageSize, length) : startIndex + pageSize;
      return `${startIndex + 1} - ${endIndex} sur ${length}`;
    };

    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  private getPhones(benevole: BenevoleModel): string {
    if (benevole.getTelephoneMobile() !== '') {
      if (benevole.getTelephoneFixe() !== '') {
        return benevole.getTelephoneMobile() + ' - ' + benevole.getTelephoneFixe();
      } else {
        return benevole.getTelephoneMobile();
      }
    } else {
      if (benevole.getTelephoneFixe() !== '') {
        return benevole.getTelephoneFixe();
      }
    }
    return '';
  }

  /**
   * Navigate to some routes with some params
   */
     public navigateTo(target: string, ...args): void {
      let routeParams: any[] = [];
      let isAnAction = false;

      if (this.navigationLinks.has(target)) {
        routeParams = this.navigationLinks.get(target);
        if (args) {
          args.forEach((arg) => {
            routeParams.push(arg);
          });
        }
      } else {
        if (this.contextualMenu.has(target)) {
          if (this.contextualMenu.get(target).hasOwnProperty('isAction')) {
            isAnAction = true;
          }
          routeParams = this.contextualMenu.get(target).path;
          if (args) {
            args.forEach((arg) => {
              routeParams.push(arg);
            });
          }
        }
      }
      if (!isAnAction) {
        this.router.navigate(routeParams);
      } else {
        const datas: BenevoleInterface[] = [...this.dataSource.data];
        const index: number = datas.findIndex((item: BenevoleInterface) => item.id === args[0]);
        // Place Dialog then go...
        const dialogRef = this.dialog.open(
          RemoveDialogComponent,
          {
            width: '250px',
            data: {item: datas[index], remove: true}
          }
        );
        dialogRef.afterClosed().subscribe((result) => {
          if (result !== undefined) {
            this.benevoleService.remove(result.item.id).subscribe();
            datas.splice(
              index,
              1
            );
            this.dataSource.data = datas;
          }
        });
      }
    }

    private setDataSource(results: BenevoleModel[]): void {
      this.dataSource.data = results.map((benevole: BenevoleModel) => {
        const tableData: BenevoleInterface = {
          id: benevole.getId(),
          dateAccueil: benevole.getDateAccueil(),
          nom: benevole.getNom(),
          prenom: benevole.getPrenom(),
          email: benevole.getEmail(),
          telephone: this.getPhones(benevole)
        };
        return tableData;
      });
      this.loading = false;
    }
}
