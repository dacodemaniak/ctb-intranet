import { AssociationService } from './../../../../../shared/services/association.service';
import { BehaviorSubject, Observable, of, scheduled } from 'rxjs';
import { Component, OnInit, Input, OnDestroy, Output, EventEmitter } from '@angular/core';
import { AbstractControl, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { debounceTime, distinctUntilChanged, tap, switchMap, takeUntil, skip, catchError } from 'rxjs/operators';


@Component({
  selector: 'app-city',
  templateUrl: './city.component.html',
  styleUrls: ['./city.component.scss']
})



export class CityComponent implements OnInit, OnDestroy {
  @Input() searchForm: FormGroup;
  @Output() public cityValue: EventEmitter<any> = new EventEmitter();

  public noResult: boolean;
  public citySelected: boolean;
  public cityCleared: boolean;
  public results: Observable<any>;

  public city: any = {
    zipCode: null,
    name: null
  };

  constructor(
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
    this.city.name = city.name;
    this.city.zipCode = city.zipCode;

    this.zipCode.setValue(city.zipCode);
    this.name.setValue(city.name);

    this.cityValue.emit(this.city);

    this.searchForm.controls.zipOrName.clearValidators();

    this.zipOrName.setValue('');

    // Replace field observation
    this.observeZipOrNameField();
  }

  public clearCity(): void {
    this.citySelected = false;

    this.zipCode.setValue('');
    this.name.setValue('');

    this.searchForm.controls.zipOrName.setValidators([
      Validators.required,
      Validators.minLength(2)
    ]);

    // Replace field observation
    this.observeZipOrNameField();


  }

  ngOnInit(): void {
    this.citySelected = false;
    this.cityCleared = true;

    this.observeZipOrNameField();
  }

  public ngOnDestroy(): void {}

  private fetch(term: string): Observable<any> {
    return term !== null ? this.associationService.fetchCities(term) : of([]);
  }

  private observeZipOrNameField(): void {
    // Observe changes on field
    this.results = this.zipOrName.valueChanges
      .pipe(
        debounceTime(500),
        distinctUntilChanged(),
        tap(() => {
          this.noResult = true;
        }),
        switchMap(
          (result: any) => this.fetch(result)
            .pipe(
              catchError((error: any) => {
                this.noResult = true;
                return of([]);
              }),
            )
        ),
        tap(() => {
          this.noResult = false;
        })
      );
  }
}
