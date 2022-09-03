import { AfterViewInit, Component, OnInit } from '@angular/core';
import { BenevoleService } from '../services/benevole.service';

import { take } from 'rxjs/operators';
import * as moment from 'moment';
import { ToolbarTitleService } from './../../../../shared/services/toolbar-title.service';
@Component({
  selector: 'app-stats-year-picker',
  templateUrl: './stats-year-picker.component.html',
  styleUrls: ['./stats-year-picker.component.scss']
})
export class StatsYearPickerComponent implements OnInit, AfterViewInit {

  private firstYear: number = 0;
  private lastYear: number = +moment().format('Y');

  public isLoading = false;

  public years: any[] = [];

  constructor(
    private service: BenevoleService,
    private toolbarTitleService: ToolbarTitleService,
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

  public ngAfterViewInit(): void {
    this.toolbarTitleService.setTitle('Statistique Bénévoles');
  }

  public onClick(year: number): void {
    this.isLoading = true;
    this.service.download(year)
      .pipe(
        take(1)
      )
      .subscribe((response: any) => {
        const dataType = response.type;
        const binaryData = [response];
        const downloadLink = document.createElement('a');
        downloadLink.href = window.URL.createObjectURL(
          new Blob(binaryData, {type: dataType})
        );
        downloadLink.setAttribute('download', 'stats');

        document.body.appendChild(downloadLink);

        downloadLink.click();
        this.isLoading = false;
      });
  }
}
