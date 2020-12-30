import { ContactModel } from '../../../../../shared/models/contact-model';
import { FormControl, FormGroup, FormBuilder, Validators, AbstractControl } from '@angular/forms';
import { fields } from '../../../../../shared/decorators/model-decorators';
import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-upd-contact',
  templateUrl: './contact-update.component.html',
  styleUrls: ['./contact-update.component.scss']
})
export class ContactUpdateComponent implements OnInit {
  @Input() public contactForm: FormGroup;

  constructor(private formBuilder: FormBuilder) { }

  // Abstract controls getters
  public get nom(): AbstractControl {
    return this.contactForm.controls.nom;
  }

  public get searchForm(): AbstractControl {
    return this.contactForm.controls.searchForm;
  }

  ngOnInit(): void {
  }

}
