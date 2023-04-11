import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToolbarTitleService } from 'src/app/shared/services/toolbar-title.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  constructor(
    private _toolbarTitleService: ToolbarTitleService,
    private _router: Router
  ) { }

  ngOnInit(): void {
    this._toolbarTitleService.setTitle('Gestion des rendez-vous');
  }
}
