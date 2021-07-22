import { NavigationService } from './../services/navigation.service';
import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[appBackButton]'
})
export class BackButtonDirective {

  constructor(
    private navigationService: NavigationService
  ) { }

  @HostListener('click') onClick(): void {
    console.log('Back to previous route');
    this.navigationService.back();
  }

}
