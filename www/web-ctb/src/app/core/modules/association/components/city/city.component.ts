import { AssociationService } from './../../../../../shared/services/association.service';
import { BehaviorSubject, Observable, of, scheduled } from 'rxjs';
import { Component, OnInit, Input } from '@angular/core';
import { AbstractControl, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { debounceTime, distinctUntilChanged, tap, switchMap, takeUntil, skip, catchError } from 'rxjs/operators';


@Component({
  selector: 'app-city',
  templateUrl: './city.component.html',
  styleUrls: ['./city.component.scss']
})



export class CityComponent implements OnInit {
  public searchForm: FormGroup;
  public noResult: boolean;
  public results: Observable<any>;

  constructor(
    private formBuilder: FormBuilder,
    private associationService: AssociationService
  ) { }

  public get zipOrName(): AbstractControl {
    return this.searchForm.controls.zipOrName;
  }

  ngOnInit(): void {
    this.searchForm = this.formBuilder.group({
      zipOrName: [
        '',
        Validators.compose([
          Validators.required,
          Validators.minLength(2)
        ])
      ]
    });

    // Observe changes on field
    this.results = this.zipOrName.valueChanges
      .pipe(
        debounceTime(500),
        distinctUntilChanged(),
        tap(() => this.noResult = true),
        switchMap(
          (result: any) => this.fetch(result)
            .pipe(
              catchError((error: any) => {
                console.log('HttpErrors was intercepted');
                return of([]);
              }),
            )
        ),
        tap(() => this.noResult = false)
      );
  }

  private fetch(term: string): Observable<any> {
    return this.associationService.fetchCities(term);
  }
}
