import { PosteModel } from './../../../../shared/models/poste-model';
import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, AbstractControl, Validators } from '@angular/forms';
import { fields } from './../../../../shared/decorators/model-decorators';

@Component({
  selector: 'app-add-poste',
  templateUrl: './add-poste.component.html',
  styleUrls: ['./add-poste.component.scss']
})
export class AddPosteComponent implements OnInit {
  public posteForm: FormGroup;

  private model: PosteModel;

  constructor(
    private formBuilder: FormBuilder
  ) { }

  public get c(): any {
    return this.posteForm.controls;
  }

  ngOnInit(): void {
    this.posteForm = this.formBuilder.group({});

    this.model = new PosteModel();

    fields.forEach((control: FormControl, name: string) => {
      if (name.startsWith('PosteModel')) {
        name = name.split('-')[1];
        // Sets the default value from the model
        control.setValue(this.model[name]);
        this.posteForm.addControl(name, control);
      }
    });
  }

  public toggleTypePermis(): void {
    if (this.c.permisConduire.value) {
      this.c.typePermis.enable();
      this.c.typePermis.setValidators(Validators.required);
    } else {
      this.c.typePermis.disable();
      this.c.typePermis.setValue(0);
      this.c.typePermis.clearValidators();
    }
  }

}
