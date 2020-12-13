import { Router } from '@angular/router';
import { AssocationDataSource } from './../helpers/assocation-data-source';
import { AssociationModel } from './../../../../shared/models/association-model';
import { AssociationService } from './../../../../shared/services/association.service';
import { environment } from './../../../../../environments/environment';
import { Title } from '@angular/platform-browser';
import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-association-list',
  templateUrl: './association-list.component.html',
  styleUrls: ['./association-list.component.scss']
})
export class AssociationListComponent implements OnInit {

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

  constructor(
    private titleService: Title,
    private associationService: AssociationService,
    private router: Router
    ) {
    this.titleService.setTitle(`${environment.appTitle} - Liste des Associations`);
  }

  ngOnInit(): void {
    this.dataSource = new AssocationDataSource(this.associationService);
    this.dataSource.loadAssociations();

    this.navigationLinks
      .set('add', ['association', 'add']);

    this.contextualMenu
      .set('update', {label: 'Mettre à jour', path: ['association', 'update']})
      .set('delete', {label: 'Supprimer', path: ['association', 'delete']})
      .set('main-contact', {label: 'Contact principal', path: ['contact', 'update']})
      .set('association-contact', {label: 'Contact association', path: ['contact', 'update']});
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
