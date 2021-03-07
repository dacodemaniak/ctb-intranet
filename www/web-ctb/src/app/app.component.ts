import { Router } from '@angular/router';
import { UserService } from './core/modules/user/services/user.service';
import { environment } from './../environments/environment';
import { Component } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  public title = 'Centre Toulousain du Bénévolat';
  public isSidenavOpened = false;

  public constructor(
    private titleService: Title,
    private userService: UserService,
    private router: Router
  ) {
    this.titleService.setTitle(`${environment.appTitle}`);
  }
  public toggleMenuVisibility(): void {
    this.isSidenavOpened = !this.isSidenavOpened;
  }
  public disconnect(): void {
    this.userService.removeAuthentication();
    this.router.navigate(['/', 'user', 'signin']);
  }
}
