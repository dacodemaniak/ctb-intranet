import { PosteDataSource } from './../helpers/poste-data-source';
import { AssociationPosteService } from './../../../../shared/services/association-poste.service';
import { Title } from '@angular/platform-browser';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AssociationModel } from './../../../../shared/models/association-model';
import { environment } from './../../../../../environments/environment';
import { PosteService } from './../../../../shared/services/poste.service';
import { MatTableDataSource } from '@angular/material/table';
import { ModeBenevolatModel } from './../../../../shared/models/mode-benevolat-model';
import { TypePosteModel } from './../../../../shared/models/type-poste-model';
import { PosteModel } from './../../../../shared/models/poste-model';
import { RemoveDialogComponent } from './../components/remove-dialog/remove-dialog.component';
import { MatDialog } from '@angular/material/dialog';

interface PosteInterface {
  id: number;
  dateCreation: Date;
  description: string;
  modeBenevolat: ModeBenevolatModel;
  typePoste: TypePosteModel;
  isActive: boolean;
  isDeletable: boolean;
  association: AssociationModel;
}
@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListComponent implements OnInit, OnDestroy {

  public associationModel: AssociationModel;
  public dataSource: MatTableDataSource<PosteInterface> = new MatTableDataSource();

  public displayedColumns: string[] = [
    'description',
    'typePoste',
    'modeBenevolat',
    'dateCreation',
    'isActive',
    'action'
  ];

  private navigationLinks: Map<string, Array<string>> = new Map();
  public contextualMenu: Map<string, any> = new Map();

  public loading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private titleService: Title,
    private associationPosteService: AssociationPosteService,
    private posteService: PosteService,
    public dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.navigationLinks
      .set('add', ['poste', 'add']);

    this.contextualMenu
      .set('update', {label: 'Mettre à jour', path: ['poste', 'update']})
      .set('delete', {label: 'Désactiver', path: ['poste', 'delete'], isAction: true});

    this.route.data
      .subscribe((data: { association: AssociationModel}) => {
        this.associationModel = data.association;
        this.titleService.setTitle(`${this.associationModel.getNom()} - Liste des Postes - ${environment.appTitle}`);

        this.posteService.all(this.associationModel).subscribe((postes: PosteModel[]) => {
          this.dataSource.data = postes.map((poste: PosteModel) => {
            const tableData: PosteInterface = {
              id: poste.getId(),
              description: poste.getDescription(),
              dateCreation: poste.getDateCreation(),
              modeBenevolat: poste.getMode(),
              typePoste: poste.getType(),
              isDeletable: poste.getIsDeletable(),
              isActive: poste.getIsActive(),
              association: this.associationModel
            };
            return tableData;
          });
        });
      });
    this.loading = false;
  }

  public ngOnDestroy(): void {
      this.posteService.resetFilters();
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
      const datas: PosteInterface[] = [...this.dataSource.data];
      const index: number = datas.findIndex((item: PosteInterface) => item.id === args[0]);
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
          this.posteService.remove(result.item.id, false).subscribe();
          datas.splice(
            index,
            1
          );
          this.dataSource.data = datas;
        }
      });
    }
  }
}
