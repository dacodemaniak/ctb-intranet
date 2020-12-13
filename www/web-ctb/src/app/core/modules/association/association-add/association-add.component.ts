import { ContactModel } from 'src/app/shared/models/contact-model';
import { map } from 'rxjs/operators';
import { Router, ActivatedRoute } from '@angular/router';
import { AssociationService } from './../../../../shared/services/association.service';
import { AssociationDto } from './../helpers/association-dto';
import { KeywordModel } from './../../../../shared/models/keyword-model';
import { Model } from './../../../../shared/models/model';
import { entities } from './../../../../shared/decorators/many-to-one-decorator';
import { fields } from './../../../../shared/decorators/model-decorators';
import { AssociationModel } from 'src/app/shared/models/association-model';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, AbstractControl, Validators } from '@angular/forms';
import { DomainService } from 'src/app/shared/services/domain.service';
import { Domain } from 'src/app/shared/models/domain';
import {
  MatSnackBar,
  MatSnackBarHorizontalPosition,
  MatSnackBarRef,
  MatSnackBarVerticalPosition
} from '@angular/material/snack-bar';
import { toBase64String } from '@angular/compiler/src/output/source_map';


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
  public mainContactForm: FormGroup;
  public mainContact: ContactModel;
  public associationContactForm: FormGroup;
  public associationContact: ContactModel;

  public keywords: KeywordModel[] = [];

  public model: AssociationModel;

  public compareDomain: ((d1: Domain, d2: Domain) => boolean) | null = this.compareByCode;

  constructor(
    private formBuilder: FormBuilder,
    private domaineService: DomainService,
    private associationService: AssociationService,
    private snackBar: MatSnackBar,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  public getControl(controlName: string): AbstractControl | null {
    return fields.get(controlName);
  }

  // Association control getters
  public get nom(): AbstractControl {
    return this.associationForm.controls.nom;
  }
  public get sigle(): AbstractControl {
    return this.associationForm.controls.sigle;
  }
  public get cotisationCTB(): AbstractControl {
    return this.associationForm.controls.cotisationCTB;
  }



  private compareByCode(d1: Domain, d2: Domain): boolean {
    return d1 && d2 && d1.getCode() === d2.getCode();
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

    Object.keys(this.mainContactForm.controls).forEach((key: string) => {
        this.associationContactForm.controls[key].setValue(this.mainContactForm.controls[key].value);
    });
  }

  public showAssociationContactForm(): void {
    this.isAssociationContactHidden = false;
  }

  public hideAssociationContactForm(): void {
    Object.keys(this.associationContactForm.controls).forEach((key: string) => {
      this.associationContactForm.controls[key].setValue('');
    });
    this.isAssociationContactHidden = true;
  }

  public get domaines(): Domain[] {
    return this.domaineService.getDomains();
  }


  ngOnInit(): void {
    // Get current year
    this.cotisations.push(new Date().getFullYear());

    this.route.data
      .subscribe(
        (data: {association: AssociationModel}) => {

          this.associationForm = this.formBuilder.group({});
          this.mainContactForm = this.formBuilder.group({});
          this.associationContactForm = this.formBuilder.group({});

          this.model = data.association;

          this.mainContact = this.model.getMainContact();
          this.associationContact = this.model.getAssociationContact();

          if (this.model.getMainContact().getId() && this.model.getAssociationContact().getId()) {
            this.isAssociationContactHidden = false;
          }

          this.keywords = this.model.getMotsCles();

          fields.forEach((control: FormControl, name: string) => {
            if (name.startsWith('AssociationModel')) {
              name = name.split('-')[1];
              // Sets the default value from the model
              control.setValue(this.model[name]);
              this.associationForm.addControl(name, control);
            }
          });

          // Map entities to local attributes
          entities.forEach((dataModel: Model<any>, supportField: string) => {
            this[supportField] = dataModel;
          });
        });
  }

  public manageCotisationFields(): void {
    if (this.associationForm.controls.cotisationCTB.value) {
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

  /**
   * Check for mainContactForm completion
   */
  public isContactComplete(): boolean {
    let isComplete = true;

    Object.keys(this.mainContactForm.controls).forEach((key: string) => {
      if (key !== 'searchForm') {
        if (this.mainContactForm.controls[key].invalid) {
          isComplete = false;
        }
      } else {
        const searchForm: FormGroup = this.mainContactForm.get('searchForm') as FormGroup;
        const values: any = searchForm.getRawValue();
        if (values.zipCode === '' || values.name === '') {
          isComplete = false;
        }
      }
    });
    return isComplete;
  }

  public validate(): void {
    const dto: AssociationDto = new AssociationDto();
    dto
      .addAssociation(this.associationForm)
      .addMainContact(this.mainContactForm)
      .addAssociationContact(this.associationContactForm)
      .addKeywords(this.keywords)
      .addCotisations(this.associationForm);

    this.associationService.save(dto.association)
      .subscribe((response: any) => {
        const toast: MatSnackBarRef<any> = this.snackBar.open(
          `L'Association ${response.nom} a bien été enregistrée`,
          null,
          {
            horizontalPosition: 'center',
            verticalPosition: 'bottom',
            duration: 3000
          }
        );
        toast.afterDismissed().subscribe(() => {
          this.router.navigate(['..', '/', 'association']);
        });
      });


  }

  private dump(): void {}
}
