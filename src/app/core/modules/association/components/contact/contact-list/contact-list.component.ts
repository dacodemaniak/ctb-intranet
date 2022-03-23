import { ContactModel } from './../../../../../../shared/models/contact-model';
import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-contact-list',
  templateUrl: './contact-list.component.html',
  styleUrls: ['./contact-list.component.scss']
})
export class ContactListComponent implements OnInit {
  @Input() public contacts: ContactModel[];
  @Output() public removeContact: EventEmitter<number> = new EventEmitter();
  @Output() public updateContact: EventEmitter<number> = new EventEmitter();
  
  constructor() { }

  ngOnInit(): void {
  }

  public remove(index: number): void {
    this.removeContact.emit(index);
  }

  public update(index: number): void {
    this.updateContact.emit(index);
  }

}
