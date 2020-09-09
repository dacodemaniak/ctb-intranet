import { AssociationService } from './../../../../../shared/services/association.service';
import { BehaviorSubject, Observable, of, scheduled } from 'rxjs';
import { Component, OnInit, Input, OnDestroy } from '@angular/core';
import { AbstractControl, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { debounceTime, distinctUntilChanged, tap, switchMap, takeUntil, skip, catchError } from 'rxjs/operators';


@Component({
  selector: 'app-city',
  templateUrl: './city.component.html',
  styleUrls: ['./city.component.scss']
})



export class CityComponent implements OnInit, OnDestroy {
  public searchForm: FormGroup;
  public noResult: boolean;
  public citySelected: boolean;
  public cityCleared: boolean;
  public results: Observable<any>;

  constructor(
    private formBuilder: FormBuilder,
    private associationService: AssociationService
  ) { }

  public get zipOrName(): AbstractControl {
    return this.searchForm.controls.zipOrName;
  }

  public get zipCode(): AbstractControl {
    return this.searchForm.controls.zipCode;
  }

  public get name(): AbstractControl {
    return this.searchForm.controls.name;
  }

  public setCity(city: any): void {
    this.citySelected = true;
    this.results = null;
    this.noResult = false;

    // Sets form content
    this.zipCode.setValue(city.zipCode);
    this.name.setValue(city.name);
    this.zipOrName.setValue('');
  }

  public clearCity(): void {
    this.citySelected = false;

    this.zipCode.setValue('');
    this.name.setValue('');

    // Replace field observation
    this.observeZipOrNameField();
  }

  ngOnInit(): void {
    this.citySelected = false;
    this.cityCleared = true;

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
    this.observeZipOrNameField();
  }

  public ngOnDestroy(): void {}

  private fetch(term: string): Observable<any> {
    return this.associationService.fetchCities(term);
  }

  private observeZipOrNameField(): void {
    // Observe changes on field
    this.results = this.zipOrName.valueChanges
      .pipe(
        debounceTime(500),
        distinctUntilChanged(),
        tap(() => {
          console.log('Change noResult to true');
          this.noResult = true;
        }),
        switchMap(
          (result: any) => this.fetch(result)
            .pipe(
              catchError((error: any) => {
                console.log('HttpErrors was intercepted');
                this.noResult = true;
                return of([]);
              }),
            )
        ),
        tap(() => {
          console.log('Change noResult to false');
          this.noResult = false;
        })
      );
  }
}
