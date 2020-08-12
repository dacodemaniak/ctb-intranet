import { fields } from './../../../../shared/decorators/model-decorators';
import { AssociationModel } from 'src/app/shared/models/association-model';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, AbstractControl } from '@angular/forms';

@Component({
  selector: 'app-association-add',
  templateUrl: './association-add.component.html',
  styleUrls: ['./association-add.component.scss']
})
export class AssociationAddComponent implements OnInit {

  public associationForm: FormGroup;

  constructor(
    private formBuilder: FormBuilder
  ) { }

  public getControl(controlName: string): AbstractControl | null {
    return fields.get(controlName);
  }

  public toggleMontantCotisation(): void {
    if (this.getControl('cotisationBenevoleDemandee').value) {
      this.getControl('montantCotisationBenevole').enable();
    } else {
      this.getControl('montantCotisationBenevole').disable();
      this.getControl('montantCotisationBenevole').setValue(0);
    }
  }

  ngOnInit(): void {
    this.associationForm = this.formBuilder.group({});
    const model = new AssociationModel();
    this.dump();
    fields.forEach((control: FormControl, name: string) => {
      control.setValue(model.getValue(name));
      this.associationForm.addControl(name, control);
    });
  }

  private dump(): void {
    let output: string;

    fields.forEach((formControl: FormControl, controlName: string) => {
      output += `name : ${controlName}\n`;
    });

    console.log(output);
  }
}
