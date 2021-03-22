import { BehaviorSubject } from 'rxjs';
import { ToolbarTitleService } from './shared/services/toolbar-title.service';
import { Router } from '@angular/router';
import { UserService } from './core/modules/user/services/user.service';
import { environment } from './../environments/environment';
import { AfterViewInit, Component } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements AfterViewInit {
  public title = 'CTB';
  public toolbarTitle: BehaviorSubject<string>;

  public isSidenavOpened = false;

  public version: string;

  public constructor(
    private titleService: Title,
    private toolbarTitleService: ToolbarTitleService,
    private userService: UserService,
    private router: Router
  ) {
    this.titleService.setTitle(`${environment.appTitle}`);
    this.version = `${environment.version}`;
  }

  ngAfterViewInit(): void {
    this.toolbarTitle = this.toolbarTitleService.title;
  }

  public toggleMenuVisibility(): void {
    this.isSidenavOpened = !this.isSidenavOpened;
  }
  public disconnect(): void {
    this.userService.removeAuthentication();
    this.router.navigate(['/', 'user', 'signin']);
  }
}
