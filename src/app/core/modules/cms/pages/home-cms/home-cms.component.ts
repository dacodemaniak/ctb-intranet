import { Component, OnInit } from '@angular/core';
import { ToolbarTitleService } from './../../../../../shared/services/toolbar-title.service';

@Component({
  selector: 'app-home-cms',
  templateUrl: './home-cms.component.html',
  styleUrls: ['./home-cms.component.scss']
})
export class HomeCmsComponent implements OnInit {

  constructor(
    private _toolbarTitleService: ToolbarTitleService,
  ) { }

  ngOnInit(): void {
    this._toolbarTitleService.setTitle('Gestion du site web')
  }

}
