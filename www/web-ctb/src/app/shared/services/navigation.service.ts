import { Injectable } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { Location } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class NavigationService {
  private history: string[] = [];

  constructor(
    private router: Router,
    private location: Location
  ) {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.history.push(event.urlAfterRedirects);
      }
    });
  }

  public back(): void {
    this.history.pop();
    if (this.history.length) {
      const previous: string = this.history.pop();
      const urlTree: string[] = previous.split('/');
      this.router.navigate(urlTree);
    } else {
      this.router.navigateByUrl('/');
    }
  }
}
