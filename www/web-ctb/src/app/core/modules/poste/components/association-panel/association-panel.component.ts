import { Component, Input, OnInit } from '@angular/core';
import { AssociationModel } from './../../../../../shared/models/association-model';

@Component({
  selector: 'app-association-panel',
  templateUrl: './association-panel.component.html',
  styleUrls: ['./association-panel.component.scss']
})
export class AssociationPanelComponent implements OnInit {
  @Input() public association: AssociationModel;

  constructor() { }

  ngOnInit(): void {
  }

}
