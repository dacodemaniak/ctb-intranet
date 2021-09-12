import { ContactModel } from './../../../../../shared/models/contact-model';
import { FormControl, FormGroup, FormBuilder, Validators, AbstractControl } from '@angular/forms';
import { fields } from './../../../../../shared/decorators/model-decorators';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent implements OnInit {
  @Input() public form: FormGroup;
  @Output() public contactData: EventEmitter<ContactModel> = new EventEmitter();

  constructor(private formBuilder: FormBuilder) { }

  // Abstract controls getters
  public get nom(): AbstractControl {
    return this.form.controls.nom;
  }

  ngOnInit(): void {
  }

  public validate(): void {
    const contact: ContactModel = new ContactModel().deserialize(this.form.value);
    this.contactData.emit(contact);
  }
}
