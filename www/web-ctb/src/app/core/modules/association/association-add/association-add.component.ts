import { Model } from './../../../../shared/models/model';
import { entities } from './../../../../shared/decorators/many-to-one-decorator';
import { fields } from './../../../../shared/decorators/model-decorators';
import { AssociationModel } from 'src/app/shared/models/association-model';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, AbstractControl, Validators } from '@angular/forms';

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
    if (this.getControl('AssociationModel-cotisationBenevoleDemandee').value) {
      this.getControl('AssociationModel-montantCotisationBenevole').enable();
      this.getControl('AssociationModel-montantCotisationBenevole').setValidators(Validators.required);
    } else {
      this.getControl('AssociationModel-montantCotisationBenevole').disable();
      this.getControl('AssociationModel-montantCotisationBenevole').setValue(0);
      this.getControl('AssociationModel-montantCotisationBenevole').clearValidators();
    }
  }

  ngOnInit(): void {
    this.associationForm = this.formBuilder.group({});
    const model = new AssociationModel();

    fields.forEach((control: FormControl, name: string) => {
      this.associationForm.addControl(name, control);
    });

    // Map entities to local attributes
    entities.forEach((dataModel: Model<any>, supportField: string) => {
      this[supportField] = dataModel;
    });
  }

  public isContactComplete(): boolean {
    let complete = true;
    // Loop over ContactModel fields to check validity
    Object.keys(this.associationForm.controls).forEach((key: string) => {
      // Is a contact field ?
      if (key.startsWith('ContactModel')) {
        const control: AbstractControl = this.associationForm.controls[key];
        if (control.invalid) {
          complete = false;
        }
      }
    });
    return complete;
  }

  private dump(): void {}
}
