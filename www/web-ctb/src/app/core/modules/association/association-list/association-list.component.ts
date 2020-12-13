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

  private navigationLinks: Map<string, Array<string>> = new Map<string, Array<string>>();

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
      .set('add', ['association', 'add'])
      .set('update', ['association', 'update']);
  }

  public navigateTo(target: string, ...args): void {


    if (this.navigationLinks.has(target)) {
      const routeParams: any[] = this.navigationLinks.get(target);
      if (args) {
        args.forEach((arg) => {
          routeParams.push(arg);
        });
      }
      console.log(routeParams);
      this.router.navigate(routeParams);
    }
  }

}
