import { Component, OnInit } from '@angular/core';
import { environment } from './../../../../../environments/environment';

@Component({
  selector: 'app-update-dialog',
  templateUrl: './update-dialog.component.html',
  styleUrls: ['./update-dialog.component.scss']
})
export class UpdateDialogComponent implements OnInit {
  public version: string;

  constructor() {
    this.version = `${environment.version}`;
  }

  ngOnInit(): void {
  }

}
