import { PrevYearsCotisationComponent } from './../components/prev-years-cotisation/prev-years-cotisation.component';
import { UserModel } from './../../../../shared/models/user-model';
import { UserService } from './../../user/services/user.service';
import { ToolbarTitleService } from './../../../../shared/services/toolbar-title.service';
import { AdresseModel } from './../../../../shared/models/adresse-model';
import { ContactModel } from './../../../../shared/models/contact-model';
import { Router, ActivatedRoute } from '@angular/router';
import { AssociationService } from './../../../../shared/services/association.service';
import { AssociationDto } from './../helpers/association-dto';
import { KeywordModel } from './../../../../shared/models/keyword-model';
import { Model } from './../../../../shared/models/model';
import { entities } from './../../../../shared/decorators/many-to-one-decorator';
import { fields } from './../../../../shared/decorators/model-decorators';
import { AssociationModel } from './../../../../shared/models/association-model';
import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, AbstractControl, Validators, FormArray } from '@angular/forms';
import { DomainService } from './../../../../shared/services/domain.service';
import { Domain } from './../../../../shared/models/domain';
import {
  MatSnackBar,
  MatSnackBarHorizontalPosition,
  MatSnackBarRef,
  MatSnackBarVerticalPosition
} from '@angular/material/snack-bar';
import { Observable } from 'rxjs';
import { filter, map, take } from 'rxjs/operators';


@Component({
  selector: 'app-association-add',
  templateUrl: './association-add.component.html',
  styleUrls: ['./association-add.component.scss']
})
export class AssociationAddComponent implements OnInit, AfterViewInit {

  public formArray: FormArray = new FormArray([]);

  public user: UserModel;

  public associationForm: FormGroup;

  public isAssociationContactHidden = true;

  /**
   * Manage cotisation state
   */
  public cotisationYear: string = new Date().getFullYear().toString();
  private previousCotisations: number[] = [];


  public adresses: any[] = [];
  public adresseForm: FormGroup;
  private searchForm: FormGroup;
  private addressIndex: number;
  public addressEditMode = true;

  public contacts: ContactModel[] = [];
  public contactForm: FormGroup;
  private contactIndex: number;
  public contactEditMode = true;

  public keywords: KeywordModel[] = [];

  public model: AssociationModel;

  public addPreviousCotisationYears: FormControl = new FormControl(false);

  public compareDomain: ((d1: Domain, d2: Domain) => boolean) | null = this.compareByCode;

  constructor(
    private formBuilder: FormBuilder,
    private domaineService: DomainService,
    private associationService: AssociationService,
    private snackBar: MatSnackBar,
    private router: Router,
    private route: ActivatedRoute,
    private toolbarTitleService: ToolbarTitleService,
    private userService: UserService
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

  public get domaines(): Domain[] {
    return this.domaineService.getDomains().filter((domain: Domain) => domain.isIsActive());
  }

  private getDomaines(): Observable<Domain[]> {
    return this.domaineService.fetch()
      .pipe(
        take(1),
        filter((domaine: any) => {
          console.log(JSON.stringify(domaine));
          return domaine.isActive;
        }),
        map((domaines: any[]) => {
          return domaines.map((domain: any) => new Domain().deserialize(domain))
        })
      );
  }

  ngOnInit(): void {
    this.userService.getUser()
      .then((user: UserModel) => {
        this.user = user;
    });

    this.route.data
      .subscribe(
        (data: {association: AssociationModel}) => {

          this.associationForm = this.formBuilder.group({});
          this.contactForm = this.formBuilder.group({});
          this.adresseForm = this.formBuilder.group({});

          this.model = data.association;

          const contact: ContactModel = new ContactModel();
          const adresse: AdresseModel = new AdresseModel();

          this.keywords = this.model.getMotsCles();

          fields.forEach((control: FormControl, name: string) => {
            if (name.startsWith('AssociationModel')) {
              name = name.split('-')[1];
              // Sets the default value from the model
              control.setValue(this.model[name]);
              this.associationForm.addControl(name, control);
            } else if (name.startsWith('ContactModel')) {
              name = name.split('-')[1];
              // Sets the default value from the model
              control.setValue(contact[name]);
              this.contactForm.addControl(name, control);
            } else if (name.startsWith('AdresseModel')) {
              name = name.split('-')[1];
              // Sets the default value from the model
              control.setValue(adresse[name]);
              this.adresseForm.addControl(name, control);
            }
          });

          // Sets the city search Form
          this.setSearchForm();
          this.adresseForm.addControl('searchForm', this.searchForm);

          // Map entities to local attributes
          entities.forEach((dataModel: Model<any>, supportField: string) => {
            this[supportField] = dataModel;
          });

          // Init form array for cotisations
          this._initFormArray();

          // Load domains
          this.domaineService.fetch()
          .pipe(
            take(1)
          ).subscribe();
        });
  }

  public ngAfterViewInit(): void {
    this.toolbarTitleService.setTitle('Créer une Association');
  }

  public addAdresse(adresse: AdresseModel): void {
    if (this.addressIndex === undefined || this.addressIndex === null) {
     this.adresses.push(adresse);
    } else {
      this.adresses.splice(this.addressIndex, 1, adresse);
    }

    this.addressIndex = null;

    if (adresse.getIsSiege()) {
      // Update control isSiege (disabled and false)
      this.adresseForm.controls.isSiege.disable();
      this.adresseForm.controls.isSiege.setValue(false);
    }
    this.addressEditMode = false;
  }

  public getAdresseSize(): number {
    return this.adresses.length;
  }

  public resetAdresseForm(): void {
    // Reset value forms
    Object.keys(this.adresseForm.controls).forEach(key => {
      if (key !== 'searchForm') {
        this.adresseForm.controls[key].setValue('');
      }
    });

    this.addressEditMode = true;
  }

  public removeAdresse(index: number): void {
    const adresse: AdresseModel = this.adresses.splice(
      index,
      1
    )[0];

    if (adresse.getIsSiege()) {
      // Update control isSiege (disabled and false)
      this.adresseForm.controls.isSiege.enable();
      this.adresseForm.controls.isSiege.setValue(true);
    }
  }

  public updateAdresse(index: number): void {
    const adresse: AdresseModel = this.adresses[index];

    // Populate adresse form
    this.adresseForm.controls.isSiege.enable();
    this.adresseForm.controls.isSiege.setValue(adresse.getIsSiege());
    this.adresseForm.controls.adresse1.setValue(adresse.getAdresse1());
    this.adresseForm.controls.adresse2.setValue(adresse.getAdresse2());
    this.adresseForm.controls.codePostal.setValue(adresse.getCodePostal());
    this.adresseForm.controls.ville.setValue(adresse.getVille());

    // Clear validator on searchForm
    this.searchForm.controls.zipOrName.clearValidators();

    this.addressIndex = index;

    this.addressEditMode = true;
  }

  public getContactSize(): number {
    return this.contacts.length;
  }

  public addContact(contact: ContactModel): void {
    if (this.contactIndex === undefined || this.contactIndex === null) {
      this.contacts.push(contact);
     } else {
       this.contacts.splice(this.contactIndex, 1, contact);
     }

    this.contactForm.reset();
    this.contactEditMode = false;
    this.contactIndex = null;
  }

  public updateContact(index: number): void {
    this.contactIndex = index;

    const contact: ContactModel = this.contacts[index];

    // Populate contact form
    this.contactForm.controls.nom.setValue(contact.getNom());
    this.contactForm.controls.prenom.setValue(contact.getPrenom());
    this.contactForm.controls.email.setValue(contact.getEmail());
    this.contactForm.controls.telephoneFixe.setValue(contact.getTelephoneFixe());
    this.contactForm.controls.telephoneMobile.setValue(contact.getTelephoneMobile());

    this.contactEditMode = true;
  }

  public removeContact(index: number): void {
    this.contacts.splice(index, 1);
    this.contactEditMode = false;
  }

  public resetContactForm(): void {
    // Reset value forms
    Object.keys(this.contactForm.controls).forEach(key => {
      this.contactForm.controls[key].setValue('');
    });

    this.contactEditMode = true;
  }

  public manageCotisationFields(): void {
    if (this.associationForm.controls.cotisationCTB.value) {
      const yearField: FormControl = new FormControl();
      yearField.setValidators(Validators.required);
      yearField.setValue(0);
      this.associationForm.addControl('year-' + this.cotisationYear, yearField);
      this.associationForm.addControl('addPreviousCotisationYears', this.addPreviousCotisationYears);
    } else {
      this.associationForm.removeControl('year-' + this.cotisationYear);
      this.associationForm.removeControl('addPreviousCotisationYears');
    }
  }

  public getCotisations(cotisations: number[]): void {
    console.log(`Receive ${cotisations}`);
    this.previousCotisations = [...cotisations];
  }

  /**
   * Check for main address
   */
  public isContactComplete(): boolean {
    let isComplete = false;

    if (this.adresses.length && this.adresses.filter((address: AdresseModel) => address.getIsSiege()).length) {
      isComplete = true;
    }

    return isComplete;
  }

  public getKeywords(keywords: KeywordModel[]): void {
    this.keywords = keywords;
  }

  public validate(): void {

    const dto: AssociationDto = new AssociationDto();
    dto
      .addAssociation(this.associationForm)
      .addKeywords(this.keywords)
      .addCotisations(this.associationForm)
      .addContacts(this.contacts)
      .addAdresses(this.adresses);
    if (this.cotisationCTB.value) {
      dto.addPreviousCotisations(this.previousCotisations);
    }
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

  private setSearchForm(): void {
    const validators: any[] = [
      Validators.required,
      Validators.minLength(2)
    ];

    // Add city search component
    this.searchForm = this.formBuilder.group({
      zipOrName: [
        '',
        Validators.compose(validators)
      ],
      zipCode: [
        {value: '', disabled: true},
      ],
      name: [
        {value: '', disabled: true},
      ]
    });
  }

  private _initFormArray(): void {

    for (let i = 0; i < 4; i++) {
      const control: FormControl = new FormControl(0);
      control.setValidators(Validators.min(0));
      this.formArray.push(
        control
      );
    }
  }
}
