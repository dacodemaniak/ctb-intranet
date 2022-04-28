import { Router } from '@angular/router';
import { TypePublicModel } from './../../../../shared/models/type-public-model';
import { ModeBenevolatModel } from './../../../../shared/models/mode-benevolat-model';
import { PosteService } from './../../../../shared/services/poste.service';
import { UserService } from './../../user/services/user.service';
import { ToolbarTitleService } from './../../../../shared/services/toolbar-title.service';
import { PosteModel } from './../../../../shared/models/poste-model';
import { Component, OnInit, AfterViewInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { AssociationModel } from './../../../../shared/models/association-model';
import { TypePosteModel } from './../../../../shared/models/type-poste-model';
import { UserModel } from './../../../../shared/models/user-model';
import { MatDialog } from '@angular/material/dialog';
import { RemoveDialogComponent } from './../components/remove-dialog/remove-dialog.component';
import { PosteInterface } from './../models/poste-interface';
import { take } from 'rxjs/operators';

@Component({
  selector: 'app-poste-list',
  templateUrl: './poste-list.component.html',
  styleUrls: ['./poste-list.component.scss']
})
export class PosteListComponent implements OnInit, AfterViewInit {

  @ViewChild(MatSort) sort: MatSort;
  @ViewChild(MatPaginator) paginator: MatPaginator;

  public dataSource: MatTableDataSource<PosteInterface> = new MatTableDataSource();
  
  public displayedColumns: string[] = [
    'association',
    'objet',
    'modeBenevolat',
    'typePoste',
    'action'
  ];

  public loading = true;

  private navigationLinks: Map<string, Array<string>> = new Map();
  public contextualMenu: Map<string, any> = new Map();

  public allPostes: PosteInterface[] = [];

  private showDisabled: boolean = false;

  constructor(
    private toolbarTitleService: ToolbarTitleService,
    private userService: UserService,
    private posteService: PosteService,
    private router: Router,
    public dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.posteService.postes().subscribe((postes: PosteModel[]) => {
      this.allPostes = postes.map((poste: PosteModel) => {
        const tableData: PosteInterface = {
          id: poste.getId(),
          association: poste.getAssociation(),
          objet: poste.getDescription(),
          modeBenevolat: poste.getMode(),
          typePoste: poste.getType(),
          isActive: poste.getIsActive(),
          isDeletable: poste.getIsDeletable()
        };
        return tableData;
      });
      if (this.showDisabled) {
        console.log('Filter only disabled postes');
        this.dataSource.data = [... this.allPostes.filter(
            (obj: PosteInterface) => !obj.isActive
          )
        ];
      } else {
          this.dataSource.data = [... this.allPostes.filter(
            (obj: PosteInterface) => obj.isActive
          )
        ];        
      }
      this.filterPoste(this.posteService.filtering$.getValue());
      this.loading = false;

      // Get connected user
      this.userService.getUser().then((connectedUser: UserModel) => {
        const user = connectedUser;

        if (user.getIsAdmin() || user.getIsAccueillant()) {
          this.contextualMenu
            .set('delete', { label: 'Désactiver', path: ['poste', 'delete'], isAction: true });
          this.contextualMenu
            .set('update', { label: 'Mettre à jour', path: ['poste', 'update'] });
        }
        this.contextualMenu
          .set('view', { label: 'Voir', path: ['poste', 'view'] });
      });
    });
  }

  ngAfterViewInit(): void {
    this.toolbarTitleService.setTitle('Liste des Postes');

    // Internationalization
    this.paginator._intl.itemsPerPageLabel = 'Postes par page';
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

  public changeShowDisabledState(state: any): void {
    this.showDisabled = state.show;
    this.filterPoste(state.filters);
  }

  /**
   * Navigate to some routes with some params
   */
     public navigateTo(target: string, ...args): void {
      let routeParams: any[] = [];
      let isAnAction = false;
      let isARemove = false;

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
        } else {
          // Some extra contextual options... ['activate', 'remove']
          // Both are actions...
          const id: number = args[0];
          if (target === 'activate') {
            // Call service to enable back Poste
            const datas: PosteInterface[] = [...this.allPostes];
            const poste: PosteInterface = datas.find((obj: PosteInterface) => obj.id === id);
            const index: number = datas.findIndex((obj: PosteInterface) => obj.id === id);
            this.posteService.remove(id, isARemove)
              .pipe(
                take(1)
              )
              .subscribe((response: any) => {
                poste.isActive = true;
                datas.splice(
                  index,
                  1,
                  poste
                );
                this.dataSource.data = [...datas.filter((obj: PosteInterface) => obj.isActive || this.showDisabled)];
              })
            return;
          } else if (target === 'remove') {
            isAnAction = true;
            console.log('Remove permanently ', id);
            isARemove = true;
          }
        }
      }
      if (!isAnAction) {
        this.router.navigate(routeParams);
      } else {
        const datas: PosteInterface[] = [...this.allPostes];
        const index: number = datas.findIndex((item: PosteInterface) => item.id === args[0]);
        const poste: PosteInterface = datas[index];
        // Place Dialog then go...
        const dialogRef = this.dialog.open(
          RemoveDialogComponent,
          {
            width: '250px',
            data: {item: datas[index], remove: isARemove}
          }
        );
        dialogRef.afterClosed().subscribe((result) => {
          if (result !== undefined) {
            this.posteService.remove(result.item.id, isARemove).subscribe();
            poste.isActive = false;
            if (!isARemove) {
              datas.splice(
                index,
                1,
                poste
              );
            } else {
              datas.splice(
                index,
                1
              );
              // Remove from whole list too
              const realIndex: number = this.allPostes.findIndex(
                (obj: PosteInterface) => obj.id === result.item.id
              );
              this.allPostes.splice(
                realIndex,
                1
              );
            }

            this.dataSource.data = [...datas.filter((obj: PosteInterface) => obj.isActive || this.showDisabled)];
          }
        });
      }
    }

    public filterPoste(selection: Map<string, any>): void { 
      if (selection.size === 0) {
        this.dataSource.data = [... this.allPostes.filter((obj) => obj.isActive === !this.showDisabled )];
      } else {
        console.log('Filter active : ' + this.showDisabled ? ' postes inactifs' : ' postes actifs');
        let postes: PosteInterface[] = [... this.allPostes.filter((obj) => obj.isActive === !this.showDisabled )];

        selection.forEach((item: any, filter: string) => {
          if (filter === 'association') {
            postes = postes.filter((obj: PosteInterface) => {
                return obj.association.getId() === item.id
              }
            );
          }

          if (filter === 'typePoste') {
            item.forEach((typePoste: any) => {
              postes = postes.filter(
                (obj: any) => obj.typePoste.code === typePoste.code
              )
            })
          }

          if (filter === 'modeBenevolat') {
            item.forEach((modeBenevolat: any) => {
              postes = postes.filter(
                (obj: any) => obj.modeBenevolat.code === modeBenevolat.code
              )
            })
          }

        });
        this.dataSource.data = [... postes];
      }
    }
}
