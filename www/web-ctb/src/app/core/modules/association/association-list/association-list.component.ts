import { UserModel } from './../../../../shared/models/user-model';
import { Router } from '@angular/router';
import { AssocationDataSource } from './../helpers/assocation-data-source';
import { AssociationModel } from './../../../../shared/models/association-model';
import { AssociationService } from './../../../../shared/services/association.service';
import { environment } from './../../../../../environments/environment';
import { Title } from '@angular/platform-browser';
import { Component, OnInit, ViewChild } from '@angular/core';
import { Observable } from 'rxjs';
import { MatPaginator } from '@angular/material/paginator';
import { tap } from 'rxjs/operators';
import { UserService } from '../../user/services/user.service';

@Component({
  selector: 'app-association-list',
  templateUrl: './association-list.component.html',
  styleUrls: ['./association-list.component.scss']
})
export class AssociationListComponent implements OnInit {

  @ViewChild(MatPaginator) paginator: MatPaginator;

  public dataSource: AssocationDataSource;
  public displayedColumns: string[] = [
    'nom',
    'sigle',
    'domaine',
    'dateCreation',
    'action'
  ];

  private navigationLinks: Map<string, Array<string>> = new Map();
  private contextualMenu: Map<string, any> = new Map();
  private user: UserModel;

  constructor(
    private titleService: Title,
    private associationService: AssociationService,
    private router: Router,
    private userService: UserService
    ) {
    this.titleService.setTitle(`${environment.appTitle} - Liste des Associations`);
  }

  ngOnInit(): void {
    this.dataSource = new AssocationDataSource(this.associationService);
    this.dataSource.loadAssociations();

    this.userService.getUser().then((user: UserModel) => {
      this.user = user;

      if (user.getIsAdmin() || user.getAssociation() === null) {
        this.navigationLinks
          .set('add', ['association', 'add']);
        this.contextualMenu
          .set('delete', {label: 'Supprimer', path: ['association', 'delete']})
      }
      this.contextualMenu
        .set('update', {label: 'Mettre à jour', path: ['association', 'update']})
        .set('contact', {label: 'Gérer les contacts', path: ['association', 'contact']})
        .set('adresse', {label: 'Gérer les adresses', path: ['association', 'adresse']})
        .set('listPoste', {label: 'Voir les postes', path: ['poste', 'list']});
    });
  }

  public ngAfterViewInit(): void {
    this.paginator.page
      .pipe(
        tap(() => this.dataSource.loadAssociations('asc', this.paginator.pageIndex, this.paginator.pageSize))
      ).subscribe();
  }

  public canDisplay(): boolean {
    return this.user && (this.user.getIsAdmin() || this.user.getAssociation() === null);
  }

  /**
   * Navigate to some routes with some params
   */
  public navigateTo(target: string, ...args): void {
    let routeParams: any[] = [];

    if (this.navigationLinks.has(target)) {
      routeParams = this.navigationLinks.get(target);
      if (args) {
        args.forEach((arg) => {
          routeParams.push(arg);
        });
      }
    } else {
      if (this.contextualMenu.has(target)) {
        routeParams = this.contextualMenu.get(target).path;
        if (args) {
          args.forEach((arg) => {
            routeParams.push(arg);
          });
        }
      }
    }
    this.router.navigate(routeParams);
  }

}
