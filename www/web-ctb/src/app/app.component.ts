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

  public constructor(private titleService: Title) {
    this.titleService.setTitle(`${environment.appTitle}`);
  }
  public toggleMenuVisibility(): void {
    this.isSidenavOpened = !this.isSidenavOpened;
  }
}
