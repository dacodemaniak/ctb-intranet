import { Directive, ElementRef, OnInit } from '@angular/core';

@Directive({
  selector: '[appRequiredField]'
})
export class RequiredFieldDirective implements OnInit {
  private nativeElement: HTMLElement;

  constructor(elementRef: ElementRef) {
    this.nativeElement = elementRef.nativeElement;
  }

  public ngOnInit(): void {
    const requiredMark: HTMLElement = document.createElement('span');
    requiredMark.classList.add('required-field');
    requiredMark.textContent = '(*)';
    this.nativeElement.appendChild(requiredMark);
  }
}
