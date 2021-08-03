import { FormGroup, FormControl, Validators, FormArray } from '@angular/forms';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-prev-years-cotisation',
  templateUrl: './prev-years-cotisation.component.html',
  styleUrls: ['./prev-years-cotisation.component.scss']
})
export class PrevYearsCotisationComponent implements OnInit {

  public form: FormGroup = new FormGroup({});
  public formArray: FormArray = new FormArray([]);
  public year: number = new Date().getFullYear();

  constructor() { }

  public get years(): FormArray {
    return this.form.get('years') as FormArray;
  }

  public getYear(): string {
    this.year = this.year - 1;
    return `Année ${this.year}`;
  }
  ngOnInit(): void {
    let currentYear: number = new Date().getFullYear() - 1;
    for (let i = 0; i < 4; i++) {
      const control: FormControl = new FormControl(0);
      control.setValidators(Validators.min(0));
      this.formArray.push(
        control
      );
      currentYear--;
    }
    this.form.addControl('years', this.formArray);
  }

}
