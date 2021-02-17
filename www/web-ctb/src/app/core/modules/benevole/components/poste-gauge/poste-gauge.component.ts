import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-poste-gauge',
  templateUrl: './poste-gauge.component.html',
  styleUrls: ['./poste-gauge.component.scss']
})
export class PosteGaugeComponent implements OnInit {

  public panelOpenState = false;

  constructor() { }

  ngOnInit(): void {
  }

}
