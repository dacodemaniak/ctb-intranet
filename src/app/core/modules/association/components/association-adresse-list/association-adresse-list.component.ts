import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar, MatSnackBarRef } from '@angular/material/snack-bar';
import { ActivatedRoute } from '@angular/router';
import { take } from 'rxjs/operators';
import { AdresseService } from 'src/app/shared/services/adresse.service';
import { AdresseModel } from './../../../../../shared/models/adresse-model';

@Component({
  selector: 'app-association-adresse-list',
  templateUrl: './association-adresse-list.component.html',
  styleUrls: ['./association-adresse-list.component.scss']
})
export class AssociationAdresseListComponent implements OnInit {
  public adresses: AdresseModel[];
  public adresseForm: FormGroup;
  public canAdd: boolean = false;
  public associationId: number;

  constructor(
    private route: ActivatedRoute,
    private formBuilder: FormBuilder,
    private adresseService: AdresseService,
    private snackBar: MatSnackBar,
  ) { }

  ngOnInit(): void {
    this.associationId = +this.route.snapshot.params.id;
    this.route.data
      .subscribe((data: {adresses: AdresseModel[]}) => {
        this.adresses = data.adresses;
        this.canAdd = this.adresses.length < 2;
        if (this.adresses.length === 2) {
          // Check isSiege
          if (this.adresses.filter((adresse: AdresseModel) => adresse.getIsSiege()).length === 2) {
            // Make only the first row as Siege
            const address: AdresseModel = this.adresses[1];
            address.setIsSiege(false);
            this.adresses.splice(
              1,
              1,
              address
            );
          }
        }
      });

    this.adresseForm = this.formBuilder.group({
      id: [
        '',
        [
          Validators.required
        ]
      ],
      isSiege: [
        '',
        [
          Validators.required
        ]
      ],
      email: [
        ''
      ],
      adresse1: [
        ''
      ],
      adresse2: [
        ''
      ],
      codePostal: [
        ''
      ],
      ville: [
        ''
      ],
    });
    this.adresseForm.disable();
  }

  public get c(): {[key: string]: AbstractControl} {
    return this.adresseForm.controls;
  }

  /**
   * 
   * @param values Raw values from form
   * @todo Better send whole array to backend to update in one transaction
   */
  public onSubmit(values): void {
    this.adresseService.save(values)
    .pipe(
      take(1)
    )
    .subscribe((response) => {
      const updatedAddress: AdresseModel = new AdresseModel().deserialize(response);
      this.updateAdresse(updatedAddress);
      // Update adresse list according isSiege
      if (this.adresses.length === 2) {
        const address: AdresseModel = this.adresses.filter((adresse: AdresseModel) => adresse.getId() !== updatedAddress.getId())[0];
        this.adresseService.save(address).pipe(take(1)).subscribe();
      }
      const toast: MatSnackBarRef<any> = this.snackBar.open(
        `L'adresse a bien été enregistrée`,
        null,
        {
          horizontalPosition: 'center',
          verticalPosition: 'bottom',
          duration: 3000
        }
      );
    }, (error) => {

    });

  }

  public add(): void {
    this.hydrateForm(new AdresseModel());
  }

  public hydrateForm(adresse: AdresseModel): void {
    console.log(`Hydrate : ${JSON.stringify(adresse)}`);
    Object.keys(this.adresseForm.controls).forEach((key: string) => {
      if (adresse.hasOwnProperty(key)) {
        this.adresseForm.controls[key].setValue(adresse[key]);
      }

      if (adresse.getId()) {
        this.adresseForm.controls.id.setValue(adresse.getId());
        this.adresseForm.controls.id.setValidators(Validators.required);
        this.adresses.length > 1 ? this.c.isSiege.enable() : null;
        this.c.email.enable();
        this.c.adresse1.enable();
        this.c.adresse2.enable();
        this.adresseForm.controls.codePostal.enable();
        this.adresseForm.controls.ville.enable();
        this.adresseForm.removeControl('searchForm');
      } else {
        this.adresseForm.controls.id.clearValidators();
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
        this.adresseForm.addControl('searchForm', searchForm);
        this.adresseForm.controls.codePostal.disable();
        this.adresseForm.controls.ville.disable();
      }
    });
  }

  private updateAdresse(adresse: any): void {
    const index: number = this.adresses.findIndex((obj: any) => obj.id === adresse.id);
    if (index !== -1) {
      this.adresses[index] = adresse;
    } else {
      this.adresses.push(adresse);
    }
    // Reset form as done
    this.adresseForm.reset();
    this.canAdd = this.adresses.length < 2;
  }

  public toggleSiege(isSiege: boolean): void {
    const id: number = this.c.id.value;
    console.log(`isSiege [${id}] : ${isSiege ? 'ok' : 'ko'}`);
    
    const hasSiege: number = this.adresses.filter((address: AdresseModel) => address.getIsSiege()).length;

    const addressIndex: number = this.adresses.findIndex((obj: AdresseModel) => obj.getId() === id);
    const address: AdresseModel = this.adresses.find((obj: AdresseModel) => obj.getId() === id);

    if (hasSiege === 0) {
      if (isSiege) {
        address.setIsSiege(true);
        this.adresses.splice(
          addressIndex,
          1,
          address
        );
      } else {
        // Restore as true isSiege value
        this.c.isSiege.setValue(true);
      }
    } else if (hasSiege === 1) {
      const siege: AdresseModel = this.adresses.filter((obj: AdresseModel) => obj.getIsSiege())[0];

      if (isSiege) {
        if (siege.getId() !== id) {
          address.setIsSiege(true);
          siege.setIsSiege(false);
          // Set new siege
          this.adresses.splice(
            addressIndex,
            1,
            address
          );
          // Set old siege
          this.adresses.splice(
            this.adresses.findIndex((obj: AdresseModel) => obj.getId() === siege.getId()),
            1,
            siege
          );
        }
      } else {
        address.setIsSiege(false);
        siege.setIsSiege(true);
        // Set new siege
        this.adresses.splice(
          addressIndex,
          1,
          address
        );
        // Set old siege
        this.adresses.splice(
          this.adresses.findIndex((obj: AdresseModel) => obj.getId() === siege.getId()),
          1,
          siege
        );
      }
    } else {
      // Both was siege
      
    }
  }

}
