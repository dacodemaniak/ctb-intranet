import { Component, OnInit } from '@angular/core';
import { BenevoleService } from '../services/benevole.service';

import { take } from 'rxjs/operators';
import * as moment from 'moment';
@Component({
  selector: 'app-stats-year-picker',
  templateUrl: './stats-year-picker.component.html',
  styleUrls: ['./stats-year-picker.component.scss']
})
export class StatsYearPickerComponent implements OnInit {

  private firstYear: number = 0;
  private lastYear: number = +moment().format('Y');

  public years: any[] = [];

  constructor(
    private service: BenevoleService
  ) { }

  ngOnInit(): void {
    this.service.firstYear()
      .pipe(
        take(1)
      )
      .subscribe((result: any) => {
        this.firstYear = result.year;

        for (let i: number = this.firstYear; i <= this.lastYear; i++) {
          this.years.push(i);
        }
      })
  }

}
