import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  public title = 'Centre Toulousain du Bénévolat';
  public isSidenavOpened = false;

  public toggleMenuVisibility(): void {
    this.isSidenavOpened = !this.isSidenavOpened;
  }
}
