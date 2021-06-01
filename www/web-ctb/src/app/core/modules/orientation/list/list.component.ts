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
  public orientations: OrientationModel[];

  constructor(
    private service: OrientationService,
    private toolbarTitleService: ToolbarTitleService,
  ) { }

  ngOnInit(): void {
    this.service.all()
      .pipe(
        take(1)
      )
      .subscribe((instructions: OrientationModel[]) => {
        this.orientations = instructions;
      });
  }

  ngAfterViewInit(): void {
    this.toolbarTitleService.setTitle('Instructions des Orientations');
  }

}
