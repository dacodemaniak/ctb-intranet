import { ContactModel } from './../../../../../shared/models/contact-model';
import { FormControl, FormGroup, FormBuilder, Validators, AbstractControl } from '@angular/forms';
import { fields } from './../../../../../shared/decorators/model-decorators';
import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent implements OnInit {
  @Input() public contactForm: FormGroup;
  @Input() private model: ContactModel;

  constructor(private formBuilder: FormBuilder) { }

  // Abstract controls getters
  public get nom(): AbstractControl {
    return this.contactForm.controls.nom;
  }

  public get searchForm(): AbstractControl {
    return this.contactForm.controls.searchForm;
  }

  ngOnInit(): void {


    // Load model annotations
    //const model: ContactModel = new ContactModel();

    fields.forEach((control: FormControl, name: string) => {
      if (name.startsWith('ContactModel')) {
        name = name.split('-')[1];
        // Sets the default value from the model
        control.setValue(this.model[name]);
        this.contactForm.addControl(name, control);
      }
    });

    const searchForm = this.formBuilder.group({
      zipOrName: [
        '',
        Validators.compose([
          Validators.required,
          Validators.minLength(2)
        ])
      ],
      zipCode: [
        {value: '', disabled: true},
      ],
      name: [
        {value: '', disabled: true},
      ]
    });
    this.contactForm.addControl('searchForm', searchForm);
  }

}
