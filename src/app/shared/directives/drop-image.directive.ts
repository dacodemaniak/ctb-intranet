import { Directive, ElementRef, EventEmitter, Host, HostListener, Output } from '@angular/core';

@Directive({
  selector: '[appDropImage]'
})
export class DropImageDirective {

  @Output() droppedImage: EventEmitter<File> = new EventEmitter<File>()
  private nativeElement: HTMLElement

  constructor(private el: ElementRef) { 
    this.nativeElement = el.nativeElement
    console.log('DropImageDirective initialized')
  }

  @HostListener('dragover', ['$event'])
  onDragOver(event: DragEvent) {
    event.preventDefault()
    event.stopPropagation()
    this.nativeElement.classList.add('drag-over')
  }

  @HostListener('dragleave', ['$event'])
  onDragLeave(event: DragEvent) {
    event.preventDefault()
    event.stopPropagation()
    this.nativeElement.classList.remove('drag-over')
  }

  @HostListener('drop', ['$event'])
  onDrop(event: DragEvent) {
    event.preventDefault()
    event.stopPropagation()
    this.nativeElement.classList.remove('drag-over')

    if (event.dataTransfer && event.dataTransfer.files.length > 0) {
      const file = event.dataTransfer.files[0]
      if (file.type.startsWith('image/')) {
        this.droppedImage.emit(file)
      } else {
        throw new Error('Le fichier déposé n\'est pas une image.')
      }
      event.dataTransfer.clearData()
    }
  }
}
