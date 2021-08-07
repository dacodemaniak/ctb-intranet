import { ToolbarTitleService } from './../../../../../shared/services/toolbar-title.service';
import { Title } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { UserModel } from './../../../../../shared/models/user-model';
import { UserService } from './../../services/user.service';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss']
})
export class UserListComponent implements OnInit {
  public dataSource: any;
  public displayedColumns: string[] = ['username', 'email', 'association', 'action'];
  public contextualMenu: Map<string, any> = new Map();
  public navigationLinks: Map<string, Array<string>> = new Map();

  constructor(
    private userService: UserService,
    private router: Router,
    private title: Title,
    private toolbarTitleService: ToolbarTitleService
  ) { }

  ngOnInit(): void {
    this.userService.all()
      .subscribe((users: UserModel[]) => {
        this.toolbarTitleService.setTitle('Liste des Utilisateurs');
        this.dataSource = users;

        this.navigationLinks
          .set('add', ['user', 'add']);

        this.contextualMenu
          .set('update', { label: 'Mettre à jour', path: ['user', 'update'] })
          .set('delete', { label: 'Supprimer', path: ['user', 'delete'] })
          .set('password', { label: 'Changer le mot de passe', path: ['user', 'password'] });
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
