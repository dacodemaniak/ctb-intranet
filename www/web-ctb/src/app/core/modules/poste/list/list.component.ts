import { PosteDataSource } from './../helpers/poste-data-source';
import { AssociationPosteService } from './../../../../shared/services/association-poste.service';
import { Title } from '@angular/platform-browser';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AssociationModel } from './../../../../shared/models/association-model';
import { environment } from './../../../../../environments/environment';
import { PosteService } from './../../../../shared/services/poste.service';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListComponent implements OnInit {

  public associationModel: AssociationModel;
  public dataSource: PosteDataSource;

  public displayedColumns: string[] = [
    'description',
    'typePoste',
    'modeBenevolat',
    'dateCreation',
    'isActive',
    'action'
  ];

  private navigationLinks: Map<string, Array<string>> = new Map();
  private contextualMenu: Map<string, any> = new Map();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private titleService: Title,
    private associationPosteService: AssociationPosteService,
    private posteService: PosteService
  ) { }

  ngOnInit(): void {
    this.navigationLinks
      .set('add', ['poste', 'add']);

    this.contextualMenu
      .set('update', {label: 'Mettre à jour', path: ['poste', 'update']})
      .set('delete', {label: 'Supprimer', path: ['poste', 'delete']});

    this.route.data
      .subscribe((data: { association: AssociationModel}) => {
        this.associationModel = data.association;
        this.titleService.setTitle(`${this.associationModel.getNom()} - Liste des Postes - ${environment.appTitle}`);

        this.dataSource = new PosteDataSource(this.posteService, this.associationModel);
        this.dataSource.load();
      });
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
