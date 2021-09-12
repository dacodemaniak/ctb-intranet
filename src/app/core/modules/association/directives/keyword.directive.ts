import { KeywordModel } from './../../../../shared/models/keyword-model';
import { ComponentFactoryResolver,
  ComponentRef,
  Directive,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  OnInit,
  Output,
  Renderer2,
  ViewContainerRef } from '@angular/core';

import { MatIcon } from '@angular/material/icon';

@Directive({
  selector: '[appKeyword]'
})
export class KeywordDirective implements OnInit {
  private nativeElement: HTMLElement;
  @Input() private value: KeywordModel;

  @Output() private removeElement: EventEmitter<any> = new EventEmitter();

  @HostListener('click') onClick(): void {
    this.removeElement.emit(this.value);
  }

  constructor(
    elementRef: ElementRef,
    private renderer: Renderer2,
    private factory: ComponentFactoryResolver,
    private viewContainerRef: ViewContainerRef
  ) {
    this.nativeElement = elementRef.nativeElement;
  }

  ngOnInit(): void  {
    this.nativeElement.classList.add('keyword-cardridge');

    // Create icon
    const iconFactory = this.factory.resolveComponentFactory(MatIcon);

    const icon: ComponentRef<any> = this.viewContainerRef.createComponent(iconFactory);


    const iconElement = icon.injector.get(MatIcon)._elementRef.nativeElement;
    this.renderer.setAttribute(iconElement, 'role', 'img');
    this.renderer.setAttribute(iconElement, 'class', 'mat-icon notranslate material-icons mat-icon-no-color');
    this.renderer.setStyle(iconElement, 'cursor', 'pointer');

    const iconContent: any = this.renderer.createText('highlight_off');

    this.renderer.appendChild(iconElement, iconContent);

    // Append icon to native element
    this.nativeElement.appendChild(iconElement);
  }
}
