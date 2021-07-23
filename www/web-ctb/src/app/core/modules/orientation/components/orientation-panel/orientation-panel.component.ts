import { Component, Input, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-orientation-panel',
  templateUrl: './orientation-panel.component.html',
  styleUrls: ['./orientation-panel.component.scss']
})
export class OrientationPanelComponent implements OnInit {
  @Input() public orientations: any[] = [];

  public associations: any[] = [];
  public associationsControl: FormControl = new FormControl();

  public benevoles: any[] = [];
  public benevolesControl: FormControl = new FormControl();

  constructor() { }

  ngOnInit(): void {
  }

  public selectedAssociation(): void {}

  public selectedBenevole(): void {}

}
