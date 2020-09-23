import { AssociationDto } from './../helpers/association-dto';
import { KeywordModel } from './../../../../shared/models/keyword-model';
import { Model } from './../../../../shared/models/model';
import { entities } from './../../../../shared/decorators/many-to-one-decorator';
import { fields } from './../../../../shared/decorators/model-decorators';
import { AssociationModel } from 'src/app/shared/models/association-model';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, AbstractControl, Validators } from '@angular/forms';
import { timestamp } from 'rxjs/operators';
import { DomainService } from 'src/app/shared/services/domain.service';
import { Domain } from 'src/app/shared/models/domain';

@Component({
  selector: 'app-association-add',
  templateUrl: './association-add.component.html',
  styleUrls: ['./association-add.component.scss']
})
export class AssociationAddComponent implements OnInit {

  public associationForm: FormGroup;

  public isAssociationContactHidden = true;

  public cotisations: number[] = [];
  public cotisationDone = false;

  public searchForm: FormGroup;

  public keywords: KeywordModel[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private domaineService: DomainService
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

  public copyContactDatas(): void {
    this.showAssociationContactForm();

    Object.keys(this.associationForm.controls).forEach((key: string) => {
      // Is a contact field ?
      if (key.startsWith('ContactModel')) {
        // Make the AssociationContactKey
        const keyParts: string[] = key.split('-');
        const associationKey: string = 'AssociationContact-' + keyParts[1];
        this.associationForm.controls[associationKey].setValue(this.associationForm.controls[key].value);
      }
    });
  }

  public showAssociationContactForm(): void {
    this.isAssociationContactHidden = false;
  }

  public hideAssociationContactForm(): void {
    Object.keys(this.associationForm.controls).forEach((key: string) => {
      // Is a contact field ?
      if (key.startsWith('AssociationContact')) {
        this.associationForm.controls[key].setValue('');
      }
    });
    this.isAssociationContactHidden = true;
  }

  public get domaines(): Domain[] {
    return this.domaineService.getDomains();
  }

  ngOnInit(): void {
    this.associationForm = this.formBuilder.group({});
    const model = new AssociationModel();

    // Sets AssociationContact fields
    const newControl: FormControl = new FormControl();
    newControl.setValidators(Validators.required);

    fields.set('AssociationContact-nom', newControl);
    fields.set('AssociationContact-prenom', new FormControl());
    fields.set('AssociationContact-email', new FormControl());
    fields.set('AssociationContact-siteWeb', new FormControl());
    fields.set('AssociationContact-telephoneFixe', new FormControl());
    fields.set('AssociationContact-telephoneMobile', new FormControl());
    fields.set('AssociationContact-adresse1', new FormControl());
    fields.set('AssociationContact-adresse2', new FormControl());

    // Get current year
    this.cotisations.push(new Date().getFullYear());

    fields.forEach((control: FormControl, name: string) => {
      this.associationForm.addControl(name, control);
    });

    // Map entities to local attributes
    entities.forEach((dataModel: Model<any>, supportField: string) => {
      this[supportField] = dataModel;
    });

    this.searchForm = this.formBuilder.group({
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
  }

  public manageCotisationFields(): void {
    if (this.getControl('AssociationModel-cotisationCTB').value) {
      const yearField: FormControl = new FormControl();
      yearField.setValidators(Validators.required);
      yearField.setValue(0);
      this.associationForm.addControl('year-' + this.cotisations[0].toString(), yearField);
    } else {
      this.cotisations.forEach((cotisationYear: number) => {
        this.associationForm.removeControl('year-' + cotisationYear.toString());
        this.cotisations = [new Date().getFullYear()];
      });
    }
  }

  public addCotisationYear(): void {
    this.cotisations.push(this.cotisations[this.cotisations.length - 1] - 1);
    // Add a new field
    const yearField: FormControl = new FormControl();
    yearField.setValidators(Validators.required);
    yearField.setValue(0);
    this.associationForm.addControl('year-' + this.cotisations[this.cotisations.length - 1].toString(), yearField);
    if (this.cotisations.length === 5) {
      this.cotisationDone = true;
    }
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

  public validate(): void {
    const dto: AssociationDto = new AssociationDto();
    dto
      .addAssociation(this.associationForm)
      .addKeywords(this.keywords);

    console.log(`About to send : ${JSON.stringify(dto.association)}`);
  }

  private dump(): void {}
}
