import { StrategyFactory } from './../helpers/strategy-factory';
import { FilterStrategyInterface } from './../helpers/filter-strategy-interface';
import { OrientationModel } from './../models/orientation-model';
import { OrientationService } from './../services/orientation.service';
import { Component, OnInit, AfterViewInit } from '@angular/core';
import { take } from 'rxjs/operators';
import { ToolbarTitleService } from './../../../../shared/services/toolbar-title.service';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListComponent implements OnInit, AfterViewInit {
  public orientations: OrientationModel[] = [];
  private allOrientations: OrientationModel[] = [];

  constructor(
    private service: OrientationService,
    private toolbarTitleService: ToolbarTitleService,
  ) { }

  ngOnInit(): void {


  }

  ngAfterViewInit(): void {
    this.toolbarTitleService.setTitle('Instructions des Orientations');
    this.service.all()
    .pipe(
      take(1)
    )
    .subscribe((instructions: OrientationModel[]) => {
      this.orientations = instructions;
      this.allOrientations = instructions;
      console.log(`All orientations was : ${JSON.stringify(this.allOrientations)}`);

      // Filtering subscription
      this.service.filters.subscribe((filters: Map<string, any[]>) => {
        if (filters.size) {
          console.log('Applying filters');
          let filteredOrientations: OrientationModel[] = [...this.allOrientations];
          filters.forEach((datas: any[], filterType: string) => {
            const strategy: FilterStrategyInterface = StrategyFactory.getStrategy(filterType);
            filteredOrientations = strategy.filter(filteredOrientations, datas);
          });
          this.orientations = filteredOrientations;
        } else {
          console.log('No filter to apply, restoring');
          this.orientations = [...this.allOrientations];
        }
      });
    });
  }

}
