import { TypePosteModel } from './../../../../shared/models/type-poste-model';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpResponse } from '@angular/common/http';
import { ToolbarTitleService } from './../../../../shared/services/toolbar-title.service';
import { StrategyFactory } from './../helpers/strategies/strategy-factory';
import { FilterStrategyInterface } from './../helpers/strategies/filter-strategy.interface';
import { UserModel } from './../../../../shared/models/user-model';
import { Router } from '@angular/router';
import { AssocationDataSource } from './../helpers/assocation-data-source';
import { AssociationModel } from './../../../../shared/models/association-model';
import { AssociationService } from './../../../../shared/services/association.service';
import { environment } from './../../../../../environments/environment';
import { Title } from '@angular/platform-browser';
import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { Observable } from 'rxjs';
import { MatPaginator } from '@angular/material/paginator';
import { tap } from 'rxjs/operators';
import { UserService } from '../../user/services/user.service';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { RemoveDialogComponent } from './../components/remove-dialog/remove-dialog.component';
import { MatDialog } from '@angular/material/dialog';
interface AssociationInterface {
  id: number;
  nom: string;
  sigle: string;
  domaine: string;
  postes: any[];
  dateCreation: Date;
}
@Component({
  selector: 'app-association-list',
  templateUrl: './association-list.component.html',
  styleUrls: ['./association-list.component.scss']
})


export class AssociationListComponent implements OnInit, AfterViewInit {

  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;

  private associations: AssociationModel[];

  public dataSource: MatTableDataSource<AssociationInterface> = new MatTableDataSource();
  public displayedColumns: string[] = [
    'nom',
    'sigle',
    'domaine',
    'postes',
    'dateCreation',
    'action'
  ];

  private navigationLinks: Map<string, Array<string>> = new Map();
  public contextualMenu: Map<string, any> = new Map();
  private user: UserModel;

  public loading = true;

  private activeAssociations = true;

  public isAdmin: boolean = false;
  public isAccueillant: boolean = false;

  constructor(
    private titleService: Title,
    private associationService: AssociationService,
    private router: Router,
    private userService: UserService,
    private toolbarTitleService: ToolbarTitleService,
    public dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {
    this.titleService.setTitle(`Liste des Associations - ${environment.appTitle}`);
  }

  ngOnInit(): void {
    // Reset filters as page load
    this.associationService.resetFilters();

    this.toolbarTitleService.setTitle('Liste des Associations');

    this.associationService.all()
      .subscribe((associations: AssociationModel[]) => {

        this.associations = associations;

        // Subscribe to filters
        this.associationService.filters
          .subscribe((filters: Map<string, any[]>) => {
            if (filters.size) {
              let filteredAssociations: AssociationModel[] = this.associations.filter(
                (asso: AssociationModel) => asso.getIsActive() === this.associationService.activeAssociation
              );
              filters.forEach((datas: any[], filterType: string) => {
                if (filterType !== 'active') {
                  console.log(`Loading strategy based on : ${filterType}`);
                  const filterStrategy: FilterStrategyInterface = StrategyFactory.getStrategy(filterType);

                  filteredAssociations = filterStrategy.filter(filteredAssociations, datas);
                }
              });
              this.loading = true;

              this.dataSource.data = filteredAssociations.map((associationData: AssociationModel) => {
                const association: AssociationInterface = {
                  id: associationData.getId(),
                  nom: associationData.getNom(),
                  sigle: associationData.getSigle(),
                  domaine: associationData.getDomaine().getLibelle(),
                  postes: this.postes(associationData),
                  dateCreation: associationData.getDateCreation()
                };
                return association;
              });
              this.loading = false;
            } else {
              this.loading = true;
              this.dataSource.data = this.associations.filter(
                (asso: AssociationModel) => asso.getIsActive() === this.associationService.activeAssociation
              ).map((associationData: AssociationModel) => {
                const association: AssociationInterface = {
                  id: associationData.getId(),
                  nom: associationData.getNom(),
                  sigle: associationData.getSigle(),
                  domaine: associationData.getDomaine().getLibelle(),
                  postes: this.postes(associationData),
                  dateCreation: associationData.getDateCreation()
                };
                return association;
              });
              this.loading = false;
            }
          });
        this.loading = false;
      }, (error: any) => {
        console.log(`Something went wrong while fetching associations`);
        this.loading = false;
      });



    // Get connected user
    this.userService.getUser().then((user: UserModel) => {
      this.user = user;
      this.isAdmin = user.getIsAdmin();
      if (user.getIsAdmin()) {
        this.navigationLinks
          .set('add', ['association', 'add']);
        this.contextualMenu
          .set('delete', { label: 'Désactiver', path: ['association', 'delete'], isAction: true });
        this.contextualMenu
          .set('update', { label: 'Mettre à jour', path: ['association', 'update'] })
          .set('contact', { label: 'Gérer les contacts', path: ['association', 'contact'] })
          .set('adresse', { label: 'Gérer les adresses', path: ['association', 'adresse'] })
          .set('view', { label: 'Voir', path: ['association', 'view'] })
          .set('listPoste', { label: 'Voir les postes', path: ['poste', 'list'] });
      } else {
        if (user.getIsAccueillant()) {
          this.isAccueillant = true;
          this.contextualMenu
            .set('update', { label: 'Mettre à jour', path: ['association', 'update'] })
            .set('contact', { label: 'Gérer les contacts', path: ['association', 'contact'] })
            .set('adresse', { label: 'Gérer les adresses', path: ['association', 'adresse'] })
            .set('view', { label: 'Voir', path: ['association', 'view'] })
            .set('listPoste', { label: 'Voir les postes', path: ['poste', 'list'] });
        } else {
          this.contextualMenu
            .set('view', { label: 'Voir', path: ['association', 'view'] }); 
        }

      }
    });
  }

  public ngAfterViewInit(): void {
    this.paginator._intl.itemsPerPageLabel = 'Associations par page';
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

  public canDisplay(): boolean {
    return this.user && (this.user.getIsAdmin() || this.user.getAssociation() === null);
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
    const datas: AssociationInterface[] = [...this.dataSource.data];
    const index: number = datas.findIndex((item: AssociationInterface) => item.id === args[0]);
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
        this.associationService.remove(result.item.id).subscribe((response: HttpResponse<any>) => {
          if (response.status === 200) {
            this.snackBar.open(
              response.body.message,
              'Ok',
              {
                duration: 2000
              }
            );
            datas.splice(
              index,
              1
            );
            this.dataSource.data = datas;
          } else {
            this.snackBar.open(
              response.body.message,
              'Erreur',
              {
                duration: 2000
              }
            );
          }
        });
      }
    });
  }
}
  private postes(association: AssociationModel): any[] {
    const postes: any[] = [];

    association.getTypesPoste().forEach((typePoste: TypePosteModel, index: number) => {
      postes.push({
        code: typePoste.getCode(),
        libelle: typePoste.getLibelle(),
        posteId: association.getPosteIds()[index]
      });
    });
    return postes;
  }
}
