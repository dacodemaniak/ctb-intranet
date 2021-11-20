import { AppUpdateService } from './shared/services/app-update.service';
import { AccueillantModel } from './shared/models/accueillant-model';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { ToolbarTitleService } from './shared/services/toolbar-title.service';
import { Router } from '@angular/router';
import { UserService } from './core/modules/user/services/user.service';
import { environment } from './../environments/environment';
import { AfterViewInit, Component, AfterViewChecked, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { delay, take, tap } from 'rxjs/operators';
import { UserModel } from './shared/models/user-model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, AfterViewInit{
  public title: Observable<string>;

  public isSidenavOpened = false;

  public version: string;

  public isAdmin: boolean = false;

  public isAccueillant: boolean = false;

  public hasUser: boolean = false;

  public constructor(
    private titleService: Title,
    private toolbarTitleService: ToolbarTitleService,
    private userService: UserService,
    private router: Router,
    private appUpdateService: AppUpdateService
  ) {
    this.titleService.setTitle(`${environment.appTitle}`);
    this.version = `${environment.version}`;
  }

  ngOnInit(): void {
    this.title = of('CTB');
    this.userService.getUser$().subscribe((result: UserModel | null) => {
      if (result) {
        this.isAdmin = result.getIsAdmin();
        this.isAccueillant = result.getIsAccueillant();
        this.hasUser = true;
      } else {
        this.hasUser = false;
      }
    })
  }

  ngAfterViewInit(): void {
    this.toolbarTitleService.title
      .pipe(
        delay(0),
        tap((toolbarTitle: string) => {
          this.title = of('CTB - ' + toolbarTitle);
        })
      ).subscribe();
  }

  public toggleMenuVisibility(): void {
    if (this.hasUser) {
      this.isSidenavOpened = !this.isSidenavOpened;
    }
  }

  public closeMenu(): void {
    this.isSidenavOpened = false;
  }

  public disconnect(): void {
    this.userService.removeAuthentication();
    this.router.navigate(['/', 'user', 'signin']);
    this.closeMenu();
  }

  public backToHome(): void {
    this.router.navigate(['/', 'association', 'list']);
  }
}
