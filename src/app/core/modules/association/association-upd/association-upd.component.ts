import { CotisationRemoveDialogComponent } from './../components/cotisation-remove-dialog/cotisation-remove-dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { ToolbarTitleService } from './../../../../shared/services/toolbar-title.service';
import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { AssociationService } from './../../../../shared/services/association.service';
import { DomainService } from './../../../../shared/services/domain.service';

import { AssociationDto } from './../helpers/association-dto';

import { Model } from './../../../../shared/models/model';
import { AssociationModel } from './../../../../shared/models/association-model';
import { KeywordModel } from './../../../../shared/models/keyword-model';
import { Domain } from './../../../../shared/models/domain';

import { fields } from './../../../../shared/decorators/model-decorators';
import { entities } from './../../../../shared/decorators/many-to-one-decorator';
import { Cotisation } from 'src/app/shared/models/cotisation';
import { take } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-association-upd',
  templateUrl: './association-upd.component.html',
  styleUrls: ['./association-upd.component.scss']
})
export class AssociationUpdComponent implements OnInit {

  public associationForm: FormGroup;
  public model: AssociationModel;

  public cotisations: string[] = [];
  private cotisationDto: any[] = [];

  public currentYear: number = new Date().getFullYear();
  public cotisationDone = false;

  public keywords: KeywordModel[] = [];

  public domaines: Domain[] = [];

  public compareDomain: ((d1: Domain, d2: Domain) => boolean) | null = this.compareById;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private formBuilder: FormBuilder,
    private domaineService: DomainService,
    private associationService: AssociationService,
    private toolbarTitleService: ToolbarTitleService,
    public dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.toolbarTitleService.setTitle('Mise à jour Association');

    this.route.data
      .subscribe(
        (data: {association: AssociationModel}) => {

          this.associationForm = this.formBuilder.group({});

          this.model = data.association;

          this.keywords = this.model.getMotsCles();

          this.getDomaines();


          fields.forEach((control: FormControl, name: string) => {
            if (name.startsWith('AssociationModel')) {
              name = name.split('-')[1];
              // Sets the default value from the model
              control.setValue(this.model[name]);
              this.associationForm.addControl(name, control);
            }
          });

          this.addCotisationFields();

          // Map entities to local attributes
          entities.forEach((dataModel: Model<any>, supportField: string) => {
            this[supportField] = dataModel;
          });
        });
  }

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

  private getDomaines(): void {
    this.domaineService.fetch()
      .pipe(
        take(1)
      )
      .subscribe(() => {
        this.domaines = this.domaineService.getDomains()
        .filter((domain: Domain) => domain.isIsActive());
      });
  }

  public getKeywords(keywords: KeywordModel[]): void {
    this.keywords = keywords;
  }

  private addCotisationFields(): void {
    this.cotisations.splice(0, 1);
    this.model.getCotisations()
    .sort((c1, c2) => c1.getAnnee() - c2.getAnnee())
    .forEach((cotisation: Cotisation) => {
      const yearField: FormControl = new FormControl();
      yearField.setValidators(Validators.required);
      yearField.setValue(cotisation.getMontant());
      this.associationForm.addControl('year-' + cotisation.getId() + '-' + cotisation.getAnnee(), yearField);
      this.cotisations.push(cotisation.getId() + '-' + cotisation.getAnnee());
    });
    // Determine if add year is available
    const lastControl: string[] = this.cotisations[this.cotisations.length - 1].split('-');
    const lastYear: number = parseInt(lastControl[lastControl.length - 1], 10);
    if (lastYear === this.currentYear) {
      this.cotisationDone = true;
    }
  }

  public manageCotisationFields(): void {
    if (this.associationForm.controls.cotisationCTB.value) {
      if (this.model.getCotisations().length === 0) {
        this.addCotisationYear();
      }
    } else {
      // Add confirmation dialog
      const dialogRef = this.dialog.open(
        CotisationRemoveDialogComponent,
        {
          width: '250px',
          data: {remove: true}
        }
      );

      dialogRef.afterClosed().subscribe((result) => {
        this.cotisations = [];
        if (result !== undefined) {
          const asyncDelete: number[] = [];
          this.cotisations.forEach((cotisationYear: string) => {
            if (+cotisationYear.split('-')[0] !== 0) {
              asyncDelete.push(+cotisationYear.split('-')[0]);
            }
            this.associationForm.removeControl('year-' + cotisationYear.toString());
            this.cotisations = ['0-' + new Date().getFullYear()];
          });
          if (asyncDelete.length) {
            this.associationService.removeCotisations(this.model.getId(), asyncDelete);
          }
        } else {
          // Restore status
          this.associationForm.controls.cotisationCTB.setValue(true);
        }
      });

    }
  }

  public addCotisationYear(): void {
    this.cotisations.push('0-' + this.currentYear);
    // Add a new field
    const yearField: FormControl = new FormControl();
    yearField.setValidators(Validators.required);
    yearField.setValue(0);
    this.associationForm.addControl('year-0-' + this.currentYear, yearField);
  }

  public validate(): void {
    const dto: AssociationDto = new AssociationDto();
    dto
      .setId(this.model.getId())
      .addAssociation(this.associationForm)
      .addKeywords(this.keywords)
      .addCotisations(this.associationForm);
      
    this.associationService.update(dto)
      .subscribe((response: any) => {
          this.router.navigate(['..', '/', 'association']);
      });
  }

  private compareById(d1: Domain, d2: Domain): boolean {

    return d1 && d2 && d1.getId() === d2.getId();
  }
}
