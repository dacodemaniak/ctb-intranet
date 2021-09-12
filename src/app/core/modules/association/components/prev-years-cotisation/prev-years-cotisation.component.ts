import { FormGroup, FormControl, Validators, FormArray } from '@angular/forms';
import { ChangeDetectionStrategy, Component, OnInit, Output, EventEmitter, Input } from '@angular/core';

@Component({
  selector: 'app-prev-years-cotisation',
  templateUrl: './prev-years-cotisation.component.html',
  styleUrls: ['./prev-years-cotisation.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PrevYearsCotisationComponent implements OnInit {

  @Output() public cotisations: EventEmitter<number[]> = new EventEmitter<number[]>();
  @Input() public formArray: FormArray = new FormArray([]);

  public form: FormGroup = new FormGroup({});

  public year: number = new Date().getFullYear();
  public cotisationYears: string[] = [];

  constructor() { }

  public get years(): FormArray {
    return this.form.get('years') as FormArray;
  }

  ngOnInit(): void {
    this._init();
  }

  public _init(): void {

    let currentYear: number = new Date().getFullYear() - 1;
    for (let i = 0; i < 4; i++) {
      this.cotisationYears.push('Année ' + currentYear);
      currentYear--;
    }
    this.form.addControl('years', this.formArray);

    // Survey years control to emit content
    this.years.valueChanges
      .subscribe((values: string[]) => {
        this.cotisations.emit(
          values
            .filter((obj: any) => {
              return obj !== 0;
            })
            .map((obj: string) => +obj)
        );
      });
  }
}
