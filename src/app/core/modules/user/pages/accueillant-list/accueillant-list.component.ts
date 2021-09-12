import { AccueillantModel } from './../../../../../shared/models/accueillant-model';
import { AccueillantService } from './../../services/accueillant.service';
import { UserService } from './../../../user/services/user.service';
import { UserModel } from './../../../../../shared/models/user-model';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { RemoveDialogComponent } from './../../components/remove-dialog/remove-dialog.component';
import { NavigationExtras, Router } from '@angular/router';
import { ToolbarTitleService } from './../../../../../shared/services/toolbar-title.service';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';

import { AccueillantInterface } from './../../helpers/interfaces/accueillant-interface';

@Component({
  selector: 'app-accueillant-list',
  templateUrl: './accueillant-list.component.html',
  styleUrls: ['./accueillant-list.component.scss']
})
export class AccueillantListComponent implements OnInit {
  @ViewChild(MatSort) sort: MatSort;
  @ViewChild(MatPaginator) paginator: MatPaginator;

  public dataSource: MatTableDataSource<AccueillantInterface> = new MatTableDataSource();
  public displayedColumns: string[] = [
    'entree',
    'nom',
    'prenom',
    'email',
    'telephone',
    'action'
  ];

  public loading = true;

  private navigationLinks: Map<string, Array<string>> = new Map();
  public contextualMenu: Map<string, any> = new Map();

  public isAdmin = false;

  private accueillants: AccueillantModel[];

  constructor(
    private accueillantService: AccueillantService,
    private userService: UserService,
    private toolbarTitleService: ToolbarTitleService,
    private router: Router,
    public dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.accueillantService.all()
    .subscribe((results: AccueillantModel[]) => {
      this.accueillants = [...results];

      this.dataSource.data = results.map((accueillant: AccueillantModel) => {

        this.toolbarTitleService.setTitle('Liste des Accueillants');

        const tableData: AccueillantInterface = {
          id: accueillant.getId(),
          entree: accueillant.getEntree(),
          nom: accueillant.getNom(),
          prenom: accueillant.getPrenom(),
          email: accueillant.getEmail(),
          telephone: this.getPhones(accueillant),
          code: accueillant.getCode(),
          user: accueillant.getUser(),
          isActive: accueillant.getIsActive()
        };
        return tableData;
      });
      this.loading = false;

      // Get connected user
      this.userService.getUser().then((user: UserModel) => {
        this.isAdmin = user.getIsAdmin();
        if (user.getIsAdmin() || user.getAssociation() === null) {
          this.navigationLinks
            .set('add', ['user', 'accueillant', 'add']);
          this.contextualMenu
            .set('delete', { label: 'Supprimer', path: ['user', 'accueillant', 'delete'], isAction: true });
        }
        this.contextualMenu
          .set('update', { label: 'Mettre à jour', path: ['user', 'accueillant', 'update'] });
      });
    });
  }
  private getPhones(data: AccueillantModel): string {
    if (data.getTelephoneMobile() !== '') {
      if (data.getTelephoneFixe() !== '') {
        return data.getTelephoneMobile() + ' - ' + data.getTelephoneFixe();
      } else {
        return data.getTelephoneMobile();
      }
    } else {
      if (data.getTelephoneFixe() !== '') {
        return data.getTelephoneFixe();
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
        const datas: AccueillantInterface[] = [...this.dataSource.data];
        const index: number = datas.findIndex((item: AccueillantInterface) => item.id === args[0]);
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
            this.accueillantService.remove(result.item.id).subscribe((accueillant: AccueillantInterface) => {
              datas.splice(
                index,
                1,
                accueillant
              );
              this.dataSource.data = datas;
            });

          }
        });
      }
    }

    public addAccount(id: number): void {
      const accueillant: AccueillantInterface = this.dataSource.data
        .find((obj: AccueillantInterface) => obj.id === id);

      const extra: NavigationExtras = {
        queryParams: {
          id: accueillant.id,
          email: accueillant.email,
          nom: accueillant.nom,
          prenom: accueillant.prenom,
          code: accueillant.code
        },
        skipLocationChange: false,
        fragment: 'top'
      };

      this.router.navigate(
        ['/', 'user', 'add-account'],
        {
          state: { accueillant: extra },
        }
      );
    }

    public updateAccount(id: number): void {}
}
